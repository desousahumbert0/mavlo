/** PDF operations built on pdf-lib. Work in the browser and in Node (used by the tests). */
import { PDFDocument, degrees } from "pdf-lib";

export async function pageCountOf(bytes: Uint8Array): Promise<number> {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  return doc.getPageCount();
}

/** Copies the given 0-based pages, in the given order, into a new PDF. */
export async function extractPages(bytes: Uint8Array, indices: number[]): Promise<Uint8Array> {
  if (indices.length === 0) throw new Error("No pages were selected.");
  const src = await PDFDocument.load(bytes, { updateMetadata: false });
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, indices);
  pages.forEach((p) => out.addPage(p));
  return out.save();
}

/** Current rotation of every page, in degrees (0, 90, 180 or 270). */
export async function pageRotationsOf(bytes: Uint8Array): Promise<number[]> {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  return doc.getPages().map((p) => ((p.getRotation().angle % 360) + 360) % 360);
}

/** Adds `added[i]` degrees (clockwise, multiples of 90) to the rotation page i already has. */
export async function rotatePdfPages(bytes: Uint8Array, added: number[]): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  const pages = doc.getPages();
  pages.forEach((p, i) => {
    const extra = (((added[i] ?? 0) % 360) + 360) % 360;
    if (extra !== 0) p.setRotation(degrees((((p.getRotation().angle + extra) % 360) + 360) % 360));
  });
  return doc.save();
}

/** Lossless clean-up: rewrites the file with compressed object streams. Often saves little. */
export async function optimizePdf(bytes: Uint8Array): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  return doc.save({ useObjectStreams: true, addDefaultPage: false });
}

export type RasterPage = { jpeg: Uint8Array; widthPx: number; heightPx: number; /** render resolution of this page; defaults to the dpi argument */ dpi?: number };

/** Builds a PDF where every page is one JPEG image, sized from the render resolution. */
export async function pdfFromJpegPages(pages: RasterPage[], dpi: number): Promise<Uint8Array> {
  const out = await PDFDocument.create();
  for (const p of pages) {
    const image = await out.embedJpg(p.jpeg);
    const w = (p.widthPx * 72) / (p.dpi ?? dpi);
    const h = (p.heightPx * 72) / (p.dpi ?? dpi);
    out.addPage([w, h]).drawImage(image, { x: 0, y: 0, width: w, height: h });
  }
  return out.save({ useObjectStreams: true });
}

export type PdfCheck = { valid: boolean; pages: number; reason?: string };

/** Confirms bytes look like a PDF and that every page can be read back. */
export async function checkPdf(bytes: Uint8Array): Promise<PdfCheck> {
  const head = new TextDecoder().decode(bytes.subarray(0, 8));
  if (!head.startsWith("%PDF-")) return { valid: false, pages: 0, reason: "Missing PDF header." };
  const tail = new TextDecoder().decode(bytes.subarray(Math.max(0, bytes.length - 1024)));
  if (!tail.includes("%%EOF")) return { valid: false, pages: 0, reason: "Missing end-of-file marker." };
  try {
    const doc = await PDFDocument.load(bytes, { updateMetadata: false });
    const pages = doc.getPageCount();
    return pages > 0 ? { valid: true, pages } : { valid: false, pages: 0, reason: "The document has no pages." };
  } catch (e) {
    return { valid: false, pages: 0, reason: e instanceof Error ? e.message : "The file could not be read." };
  }
}

/** "password" for encrypted files, "unreadable" for anything else. The tools turn the code into a message in the page language. */
export function pdfErrorCode(e: unknown): "password" | "unreadable" {
  const msg = e instanceof Error ? e.message : String(e);
  return /encrypt|password/i.test(msg) ? "password" : "unreadable";
}

export function explainPdfError(e: unknown): string {
  const msg = e instanceof Error ? e.message : "";
  if (/encrypt/i.test(msg)) return "This PDF is password-protected. Remove the password first, then try again.";
  return "This file could not be read. It may be damaged or not a real PDF.";
}
