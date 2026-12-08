/**
 * Turns the editor's HTML into a .docx file with the `docx` library (loaded only when exporting).
 * Supported: paragraphs, headings, bold/italic/underline/strikethrough, sub/superscript, links,
 * bullet and numbered lists (nested), tables, block quotes, horizontal rules, images and alignment.
 */
import { sanitizeHtml } from "./html-sanitize";

type Docx = typeof import("docx");
type Fmt = { bold?: boolean; italics?: boolean; underline?: boolean; strike?: boolean; sup?: boolean; sub?: boolean; link?: boolean };
type Inline = InstanceType<Docx["TextRun"]> | InstanceType<Docx["ImageRun"]> | InstanceType<Docx["ExternalHyperlink"]>;
type Block = InstanceType<Docx["Paragraph"]> | InstanceType<Docx["Table"]>;

const INLINE_BREAKERS = new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "TABLE", "BLOCKQUOTE", "HR"]);
const MAX_IMAGE_WIDTH = 600;

function dataUrlToBytes(src: string): { bytes: Uint8Array; mime: string } | null {
  const m = /^data:(image\/[a-z+]+);base64,(.*)$/i.exec(src);
  if (!m) return null;
  const bin = atob(m[2]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { bytes, mime: m[1].toLowerCase() };
}

async function imageInfo(bytes: Uint8Array, mime: string): Promise<{ bytes: Uint8Array; type: "png" | "jpg" | "gif"; width: number; height: number } | null> {
  try {
    const bitmap = await createImageBitmap(new Blob([bytes as BlobPart], { type: mime }));
    const { width, height } = bitmap;
    if (mime === "image/png" || mime === "image/jpeg" || mime === "image/jpg" || mime === "image/gif") {
      bitmap.close();
      return { bytes, type: mime === "image/png" ? "png" : mime === "image/gif" ? "gif" : "jpg", width, height };
    }
    // WebP and others are not supported inside .docx: convert to PNG.
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0);
    bitmap.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"));
    return blob ? { bytes: new Uint8Array(await blob.arrayBuffer()), type: "png", width, height } : null;
  } catch {
    return null;
  }
}

export async function htmlToDocxBlob(html: string, title = "Document"): Promise<Blob> {
  const d = await import("docx");
  const doc = new DOMParser().parseFromString(`<body>${sanitizeHtml(html)}</body>`, "text/html");
  let orderedInstance = 0;

  const alignOf = (el: Element) => {
    const a = /text-align:\s*(\w+)/.exec(el.getAttribute("style") ?? "")?.[1];
    return a === "center" ? d.AlignmentType.CENTER : a === "right" ? d.AlignmentType.RIGHT : a === "justify" ? d.AlignmentType.JUSTIFIED : undefined;
  };

  async function inline(node: Node, fmt: Fmt): Promise<Inline[]> {
    const out: Inline[] = [];
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = (child.textContent ?? "").replace(/\s+/g, " ");
        if (text !== "")
          out.push(new d.TextRun({ text, bold: fmt.bold, italics: fmt.italics, underline: fmt.underline || fmt.link ? {} : undefined, strike: fmt.strike, superScript: fmt.sup, subScript: fmt.sub, color: fmt.link ? "0563C1" : undefined }));
        continue;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) continue;
      const el = child as Element;
      const tag = el.tagName.toUpperCase();
      if (tag === "BR") out.push(new d.TextRun({ break: 1 }));
      else if (tag === "STRONG") out.push(...(await inline(el, { ...fmt, bold: true })));
      else if (tag === "EM") out.push(...(await inline(el, { ...fmt, italics: true })));
      else if (tag === "U") out.push(...(await inline(el, { ...fmt, underline: true })));
      else if (tag === "S") out.push(...(await inline(el, { ...fmt, strike: true })));
      else if (tag === "SUP") out.push(...(await inline(el, { ...fmt, sup: true })));
      else if (tag === "SUB") out.push(...(await inline(el, { ...fmt, sub: true })));
      else if (tag === "A") {
        const href = el.getAttribute("href");
        const kids = await inline(el, { ...fmt, link: !!href });
        if (href) out.push(new d.ExternalHyperlink({ link: href, children: kids as InstanceType<Docx["TextRun"]>[] }));
        else out.push(...kids);
      } else if (tag === "IMG") {
        const parsed = dataUrlToBytes(el.getAttribute("src") ?? "");
        const info = parsed ? await imageInfo(parsed.bytes, parsed.mime) : null;
        if (info) {
          const scale = Math.min(1, MAX_IMAGE_WIDTH / info.width);
          out.push(new d.ImageRun({ type: info.type, data: info.bytes, transformation: { width: Math.max(1, Math.round(info.width * scale)), height: Math.max(1, Math.round(info.height * scale)) } }));
        }
      } else if (!INLINE_BREAKERS.has(tag)) out.push(...(await inline(el, fmt)));
    }
    return out;
  }

  async function paragraphs(el: Element, extra: Record<string, unknown> = {}): Promise<Block[]> {
    // Inline content of a container, split into paragraphs wherever block children appear.
    const blocks: Block[] = [];
    let run: Node[] = [];
    const flush = async () => {
      if (run.length === 0) return;
      const holder = doc.createElement("span");
      run.forEach((n) => holder.appendChild(n.cloneNode(true)));
      const children = await inline(holder, {});
      if (children.length > 0) blocks.push(new d.Paragraph({ children, ...extra }));
      run = [];
    };
    for (const child of Array.from(el.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE && INLINE_BREAKERS.has((child as Element).tagName.toUpperCase())) {
        await flush();
        blocks.push(...(await block(child as Element, extra)));
      } else run.push(child);
    }
    await flush();
    return blocks;
  }

  async function list(el: Element, ordered: boolean, level: number, instance: number): Promise<Block[]> {
    const blocks: Block[] = [];
    for (const li of Array.from(el.children).filter((c) => c.tagName.toUpperCase() === "LI")) {
      const nested = Array.from(li.children).filter((c) => ["UL", "OL"].includes(c.tagName.toUpperCase()));
      const own = li.cloneNode(true) as Element;
      own.querySelectorAll("ul,ol").forEach((n) => n.remove());
      // A list item may hold its text directly or inside <p> elements; keep all of it in one numbered paragraph.
      const children: Inline[] = [];
      let first = true;
      for (const part of Array.from(own.childNodes)) {
        const isBlock = part.nodeType === Node.ELEMENT_NODE && INLINE_BREAKERS.has((part as Element).tagName.toUpperCase());
        if (isBlock) {
          if (!first) children.push(new d.TextRun({ break: 1 }));
          children.push(...(await inline(part, {})));
          first = false;
        } else {
          const holder = doc.createElement("span");
          holder.appendChild(part.cloneNode(true));
          const runs = await inline(holder, {});
          if (runs.length > 0) first = false;
          children.push(...runs);
        }
      }
      blocks.push(new d.Paragraph({ children, alignment: alignOf(li), numbering: { reference: ordered ? "numbered" : "bullets", level: Math.min(level, 3), instance } }));
      for (const n of nested) blocks.push(...(await list(n, n.tagName.toUpperCase() === "OL", level + 1, ordered === (n.tagName.toUpperCase() === "OL") ? instance : ++orderedInstance)));
    }
    return blocks;
  }

  async function table(el: Element): Promise<Block[]> {
    const border = { style: d.BorderStyle.SINGLE, size: 4, color: "999999" };
    const rows = Array.from(el.querySelectorAll("tr")).filter((tr) => tr.closest("table") === el);
    const cols = Math.max(1, ...rows.map((tr) => Array.from(tr.children).reduce((n, c) => n + (Number(c.getAttribute("colspan")) || 1), 0)));
    const out = [];
    for (const tr of rows) {
      const cells = [];
      for (const td of Array.from(tr.children).filter((c) => ["TD", "TH"].includes(c.tagName.toUpperCase()))) {
        const isHeader = td.tagName.toUpperCase() === "TH";
        let content = await paragraphs(td, { alignment: alignOf(td) });
        if (isHeader) content = await paragraphs(td.cloneNode(true) as Element).then(async () => paragraphs(wrapStrong(td)));
        if (content.length === 0) content = [new d.Paragraph({})];
        cells.push(new d.TableCell({ children: content as InstanceType<Docx["Paragraph"]>[], columnSpan: Number(td.getAttribute("colspan")) || undefined, rowSpan: Number(td.getAttribute("rowspan")) || undefined }));
      }
      if (cells.length > 0) out.push(new d.TableRow({ children: cells }));
    }
    if (out.length === 0) return [];
    return [new d.Table({ rows: out, width: { size: 100, type: d.WidthType.PERCENTAGE }, columnWidths: Array(cols).fill(Math.floor(9000 / cols)), borders: { top: border, bottom: border, left: border, right: border, insideHorizontal: border, insideVertical: border } }), new d.Paragraph({})];
  }

  function wrapStrong(td: Element): Element {
    const copy = doc.createElement("div");
    const strong = doc.createElement("strong");
    td.childNodes.forEach((n) => strong.appendChild(n.cloneNode(true)));
    copy.appendChild(strong);
    return copy;
  }

  async function block(el: Element, extra: Record<string, unknown> = {}): Promise<Block[]> {
    const tag = el.tagName.toUpperCase();
    const heading = /^H([1-6])$/.exec(tag);
    if (heading) {
      const levels = [d.HeadingLevel.HEADING_1, d.HeadingLevel.HEADING_2, d.HeadingLevel.HEADING_3, d.HeadingLevel.HEADING_4, d.HeadingLevel.HEADING_5, d.HeadingLevel.HEADING_6];
      return [new d.Paragraph({ heading: levels[Number(heading[1]) - 1], alignment: alignOf(el), children: await inline(el, {}) })];
    }
    if (tag === "P") {
      const children = await inline(el, {});
      return [new d.Paragraph({ children, alignment: alignOf(el), ...extra })];
    }
    if (tag === "UL" || tag === "OL") return list(el, tag === "OL", 0, tag === "OL" ? ++orderedInstance : 0);
    if (tag === "TABLE") return table(el);
    if (tag === "BLOCKQUOTE") return paragraphs(el, { indent: { left: 720 }, alignment: alignOf(el) });
    if (tag === "HR") return [new d.Paragraph({ border: { bottom: { style: d.BorderStyle.SINGLE, size: 6, color: "999999", space: 1 } } })];
    return paragraphs(el, extra);
  }

  const body = await paragraphs(doc.body);
  const document = new d.Document({
    title,
    creator: "",
    styles: { default: { document: { run: { font: "Calibri", size: 22 }, paragraph: { spacing: { after: 120 } } } } },
    numbering: {
      config: [
        { reference: "bullets", levels: [0, 1, 2, 3].map((level) => ({ level, format: d.LevelFormat.BULLET, text: ["•", "◦", "▪", "•"][level], alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 720 * (level + 1), hanging: 360 } } } })) },
        { reference: "numbered", levels: [0, 1, 2, 3].map((level) => ({ level, format: d.LevelFormat.DECIMAL, text: `%${level + 1}.`, alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 720 * (level + 1), hanging: 360 } } } })) },
      ],
    },
    sections: [{ children: body.length > 0 ? body : [new d.Paragraph({})] }],
  });
  return d.Packer.toBlob(document);
}
