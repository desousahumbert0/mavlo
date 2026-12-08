/** Opens a .docx file as simple HTML with mammoth (loaded only when needed), then cleans it. */
import { sanitizeHtml } from "./html-sanitize";
import { ToolError } from "./tool-error";

type MammothApi = { convertToHtml(input: { arrayBuffer: ArrayBuffer }, options?: { styleMap?: string[] }): Promise<{ value: string; messages: { type: string; message: string }[] }> };

export const MAX_DOCX_BYTES = 40 * 1024 * 1024;

export async function docxToHtml(file: File): Promise<{ html: string; warnings: string[] }> {
  if (/\.doc$/i.test(file.name)) throw new ToolError("old-doc");
  const buffer = await file.arrayBuffer();
  const head = new Uint8Array(buffer.slice(0, 2));
  if (head[0] !== 0x50 || head[1] !== 0x4b) throw new ToolError("not-docx");
  const mod = (await import("mammoth")) as unknown as MammothApi & { default?: MammothApi };
  const api: MammothApi = typeof mod.convertToHtml === "function" ? mod : (mod.default as MammothApi);
  let result;
  try {
    result = await api.convertToHtml({ arrayBuffer: buffer }, { styleMap: ["p[style-name='Title'] => h1:fresh", "p[style-name='Subtitle'] => h2:fresh", "u => u", "strike => s"] });
  } catch {
    throw new ToolError("unreadable");
  }
  const warnings = [...new Set(result.messages.filter((m) => m.type === "warning").map((m) => m.message))].slice(0, 5);
  return { html: sanitizeHtml(result.value), warnings };
}
