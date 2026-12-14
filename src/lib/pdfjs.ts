/**
 * Loads pdf.js on demand from this site's own /vendor/pdfjs folder (copied from node_modules by
 * scripts/copy-vendor.mjs). It is never part of the main JavaScript bundle and nothing is fetched
 * from another domain.
 */
export type PdfViewport = { width: number; height: number; scale: number; rotation: number };
export type PdfPage = {
  /** The page's own /Rotate value. */
  rotate: number;
  getViewport(o: { scale: number; rotation?: number }): PdfViewport;
  render(o: { canvasContext: CanvasRenderingContext2D; viewport: PdfViewport; canvas?: HTMLCanvasElement; transform?: number[] }): { promise: Promise<void>; cancel(): void };
  cleanup(): void;
  getTextContent(): Promise<{ items: { str?: string; transform?: number[]; width?: number; height?: number }[] }>;
};
export type PdfDocument = { numPages: number; getPage(n: number): Promise<PdfPage>; destroy(): Promise<void> };
type PdfjsModule = {
  getDocument(src: Record<string, unknown>): { promise: Promise<PdfDocument>; destroy(): Promise<void> };
  GlobalWorkerOptions: { workerSrc: string };
};

const BASE = "/vendor/pdfjs";
let loading: Promise<PdfjsModule> | null = null;

export function loadPdfjs(): Promise<PdfjsModule> {
  if (!loading) {
    loading = (import(/* webpackIgnore: true */ `${BASE}/pdf.min.mjs`) as Promise<PdfjsModule>)
      .then((m) => {
        m.GlobalWorkerOptions.workerSrc = `${BASE}/pdf.worker.min.mjs`;
        return m;
      })
      .catch((e) => {
        loading = null;
        throw new Error("The PDF engine could not be loaded. Check your connection and reload the page.", { cause: e });
      });
  }
  return loading;
}

export async function openPdf(bytes: Uint8Array): Promise<PdfDocument> {
  const pdfjs = await loadPdfjs();
  // pdf.js takes ownership of the buffer it is given, so hand it a copy.
  const task = pdfjs.getDocument({ data: bytes.slice(), cMapUrl: `${BASE}/cmaps/`, cMapPacked: true, standardFontDataUrl: `${BASE}/standard_fonts/`, isEvalSupported: false });
  const doc = await task.promise;
  // Releasing the document is done through the loading task: it works in every pdf.js version,
  // while the document object itself has not always offered destroy().
  let destroyed = false;
  return {
    get numPages() {
      return doc.numPages;
    },
    getPage: (n: number) => doc.getPage(n),
    destroy: async () => {
      if (destroyed) return;
      destroyed = true;
      await task.destroy();
    },
  };
}

export const MAX_RENDER_PIXELS = 40_000_000;

/** Renders one page onto a white canvas and encodes it. `dpi` is relative to PDF's 72-points-per-inch. */
export async function renderPage(page: PdfPage, dpi: number, mime: "image/jpeg" | "image/png", quality: number): Promise<{ blob: Blob; width: number; height: number; scale: number }> {
  let scale = dpi / 72;
  const base = page.getViewport({ scale: 1 });
  if (base.width * base.height * scale * scale > MAX_RENDER_PIXELS) scale = Math.sqrt(MAX_RENDER_PIXELS / (base.width * base.height));
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not create a drawing surface for this page.");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport, canvas }).promise;
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mime, quality));
  const { width, height } = canvas;
  canvas.width = 0;
  canvas.height = 0;
  page.cleanup();
  if (!blob) throw new Error("A page could not be turned into an image.");
  return { blob, width, height, scale };
}
