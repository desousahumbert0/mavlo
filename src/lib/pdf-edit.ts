/**
 * PDF editing with pdf-lib: text, highlights, cover boxes and images placed on pages, form filling,
 * and page rotation, deletion and reordering. Annotations are stored in "view space": points measured
 * from the top-left corner of the page as it is displayed (after rotation), so what the person sees
 * on screen is what ends up in the file.
 */
import { ToolError } from "./tool-error";
import { PDFCheckBox, PDFDocument, PDFDropdown, PDFOptionList, PDFRadioGroup, PDFTextField, StandardFonts, degrees, rgb } from "pdf-lib";

export type Rotation = 0 | 90 | 180 | 270;
export type ViewBox = { x: number; y: number; width: number; height: number };

export const normalizeRotation = (r: number): Rotation => ((((Math.round(r / 90) * 90) % 360) + 360) % 360) as Rotation;

/** Size of the page as displayed (width and height swap for 90° and 270°). */
export const displaySize = (box: ViewBox, rotation: number): { width: number; height: number } =>
  normalizeRotation(rotation) % 180 === 0 ? { width: box.width, height: box.height } : { width: box.height, height: box.width };

/** Converts a point on the displayed page (top-left origin) to PDF user space (bottom-left origin). */
export function viewToUser(box: ViewBox, rotation: number, u: number, v: number): [number, number] {
  switch (normalizeRotation(rotation)) {
    case 0:
      return [box.x + u, box.y + box.height - v];
    case 90:
      return [box.x + v, box.y + u];
    case 180:
      return [box.x + box.width - u, box.y + v];
    default:
      return [box.x + box.width - v, box.y + box.height - u];
  }
}

export const LINE_HEIGHT = 1.2;
export const BASELINE = 0.95;

export type TextAnnotation = { id: string; kind: "text"; page: number; u: number; v: number; text: string; size: number; color: string };
export type RectAnnotation = { id: string; kind: "highlight" | "cover"; page: number; u: number; v: number; w: number; h: number; color: string };
export type ImageAnnotation = { id: string; kind: "image"; page: number; u: number; v: number; w: number; h: number; mime: "image/png" | "image/jpeg"; bytes: Uint8Array };
export type Annotation = TextAnnotation | RectAnnotation | ImageAnnotation;

export type PageEdit = { source: number; rotate: number };
export type FormValue = { name: string; value: string | boolean };
export type EditInput = { pages: PageEdit[]; annotations: Annotation[]; fields: FormValue[] };

// Characters the built-in Helvetica font can write (WinAnsi encoding).
const WIN_ANSI_EXTRA = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
export function unsupportedChars(text: string): string[] {
  const bad = new Set<string>();
  for (const ch of text.replace(/\t/g, " ")) {
    if (ch === "\n" || ch === "\r") continue;
    const c = ch.codePointAt(0) ?? 0;
    const ok = (c >= 0x20 && c <= 0x7e) || (c >= 0xa0 && c <= 0xff) || WIN_ANSI_EXTRA.includes(ch);
    if (!ok) bad.add(ch);
  }
  return [...bad];
}

export function hexToRgb(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  const n = m ? parseInt(m[1], 16) : 0;
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

export type FormFieldInfo = { name: string; type: "text" | "checkbox" | "dropdown" | "radio" | "list"; value: string | boolean; options: string[]; readOnly: boolean; multiline: boolean };

export async function listFormFields(bytes: Uint8Array): Promise<FormFieldInfo[]> {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  let fields;
  try {
    fields = doc.getForm().getFields();
  } catch {
    return [];
  }
  const out: FormFieldInfo[] = [];
  for (const f of fields) {
    const name = f.getName();
    const readOnly = f.isReadOnly();
    if (f instanceof PDFTextField) out.push({ name, type: "text", value: f.getText() ?? "", options: [], readOnly, multiline: f.isMultiline() });
    else if (f instanceof PDFCheckBox) out.push({ name, type: "checkbox", value: f.isChecked(), options: [], readOnly, multiline: false });
    else if (f instanceof PDFDropdown) out.push({ name, type: "dropdown", value: f.getSelected()[0] ?? "", options: f.getOptions(), readOnly, multiline: false });
    else if (f instanceof PDFRadioGroup) out.push({ name, type: "radio", value: f.getSelected() ?? "", options: f.getOptions(), readOnly, multiline: false });
    else if (f instanceof PDFOptionList) out.push({ name, type: "list", value: f.getSelected()[0] ?? "", options: f.getOptions(), readOnly, multiline: false });
  }
  return out;
}

export async function buildEditedPdf(src: Uint8Array, input: EditInput): Promise<Uint8Array> {
  const doc = await PDFDocument.load(src, { updateMetadata: false });
  const helvetica = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  const addedRotation = new Map(input.pages.map((p) => [p.source, p.rotate]));

  // 1) Form fields
  if (input.fields.length > 0) {
    const form = doc.getForm();
    for (const fv of input.fields) {
      const field = form.getFieldMaybe(fv.name);
      if (!field) continue;
      if (field instanceof PDFTextField) field.setText(String(fv.value) === "" ? undefined : String(fv.value));
      else if (field instanceof PDFCheckBox) (fv.value === true ? field.check() : field.uncheck());
      else if (field instanceof PDFDropdown) (String(fv.value) === "" ? field.clear() : field.select(String(fv.value)));
      else if (field instanceof PDFRadioGroup) (String(fv.value) === "" ? field.clear() : field.select(String(fv.value)));
      else if (field instanceof PDFOptionList) (String(fv.value) === "" ? field.clear() : field.select(String(fv.value)));
    }
    form.updateFieldAppearances(helvetica);
  }

  // 2) Annotations, converted from view space to PDF user space
  const embedded = new Map<string, Awaited<ReturnType<typeof doc.embedPng>>>();
  for (const a of input.annotations) {
    const page = pages[a.page];
    if (!page) continue;
    const c = page.getCropBox();
    const box: ViewBox = { x: c.x, y: c.y, width: c.width, height: c.height };
    const rot = normalizeRotation(page.getRotation().angle + (addedRotation.get(a.page) ?? 0));
    if (a.kind === "text") {
      const lines = a.text.replace(/\t/g, "  ").split(/\r?\n/);
      lines.forEach((line, i) => {
        if (line === "") return;
        const [x, y] = viewToUser(box, rot, a.u, a.v + (BASELINE + LINE_HEIGHT * i) * a.size);
        page.drawText(line, { x, y, size: a.size, font: helvetica, color: hexToRgb(a.color), rotate: degrees(rot) });
      });
    } else if (a.kind === "highlight" || a.kind === "cover") {
      const [x1, y1] = viewToUser(box, rot, a.u, a.v);
      const [x2, y2] = viewToUser(box, rot, a.u + a.w, a.v + a.h);
      page.drawRectangle({ x: Math.min(x1, x2), y: Math.min(y1, y2), width: Math.abs(x2 - x1), height: Math.abs(y2 - y1), color: hexToRgb(a.color), opacity: a.kind === "highlight" ? 0.35 : 1, borderWidth: 0 });
    } else if (a.kind === "image") {
      const cacheKey = `${a.id}`;
      let img = embedded.get(cacheKey);
      if (!img) {
        img = a.mime === "image/png" ? await doc.embedPng(a.bytes) : await doc.embedJpg(a.bytes);
        embedded.set(cacheKey, img);
      }
      const [x, y] = viewToUser(box, rot, a.u, a.v + a.h);
      page.drawImage(img, { x, y, width: a.w, height: a.h, rotate: degrees(rot) });
    }
  }

  // 3) Rotation, deletion and order, in place so form fields on kept pages survive
  for (const pe of input.pages) {
    if (pe.rotate % 360 !== 0) {
      const p = pages[pe.source];
      p.setRotation(degrees(normalizeRotation(p.getRotation().angle + pe.rotate)));
    }
  }
  const identity = input.pages.length === pages.length && input.pages.every((p, i) => p.source === i);
  if (input.pages.length === 0) throw new ToolError("no-pages");
  if (!identity) {
    for (let i = pages.length - 1; i >= 0; i--) doc.removePage(i);
    for (const pe of input.pages) doc.addPage(pages[pe.source]);
  }
  return doc.save({ useObjectStreams: false });
}
