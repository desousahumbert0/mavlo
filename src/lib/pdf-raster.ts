/** Renders PDF pages to images in the browser (pdf.js) and rebuilds PDFs from them. */
import { openPdf, renderPage } from "./pdfjs";

export type RasterOptions = {
  /** 1-based page numbers, in output order. */
  pages: number[];
  dpi: number;
  mime: "image/jpeg" | "image/png";
  quality: number;
  onProgress?: (done: number, total: number) => void;
  shouldCancel?: () => boolean;
};

export type RenderedPage = { number: number; blob: Blob; width: number; height: number; /** pixels per PDF point actually used */ scale: number };

/** Calls onPage after each page so memory can be released as results are consumed. */
export async function renderPdfPages(bytes: Uint8Array, o: RasterOptions, onPage: (p: RenderedPage) => void | Promise<void>): Promise<void> {
  const doc = await openPdf(bytes);
  try {
    for (let i = 0; i < o.pages.length; i++) {
      if (o.shouldCancel?.()) throw new Error("cancelled");
      const n = o.pages[i];
      const page = await doc.getPage(n);
      const r = await renderPage(page, o.dpi, o.mime, o.quality);
      await onPage({ number: n, ...r });
      o.onProgress?.(i + 1, o.pages.length);
      await new Promise((res) => setTimeout(res, 0));
    }
  } finally {
    await doc.destroy();
  }
}

export async function pdfPageCountViaPdfjs(bytes: Uint8Array): Promise<number> {
  const doc = await openPdf(bytes);
  const n = doc.numPages;
  await doc.destroy();
  return n;
}
