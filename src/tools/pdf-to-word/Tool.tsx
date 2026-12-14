"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { blocksToDocx } from "@/lib/pdf-docx";
import { bodySizeOf, pageHasText, pageToBlocks, type Block, type TextItem } from "@/lib/pdf-text";
import { pdfErrorCode } from "@/lib/pdf-tools";
import { openPdf } from "@/lib/pdfjs";

const MAX_BYTES = 50 * 1024 * 1024;
const MAX_PAGES = 200;

/** An error whose message is already written for the visitor. */
class Known extends Error {}

export default function PdfToWord() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ blob: Blob; pages: number; blocks: number; empty: number } | null>(null);
  const cancelled = useRef(false);
  const mounted = useRef(true);
  useEffect(() => () => void (mounted.current = false), []);

  async function convert(f: File) {
    setError("");
    setResult(null);
    if (f.type !== "application/pdf" && !/\.pdf$/i.test(f.name)) return setError(tr("Please choose a PDF file."));
    if (f.size > MAX_BYTES) return setError(tr("This PDF is too large for this tool (maximum {0}).", formatBytes(MAX_BYTES)));
    setFile(f);
    cancelled.current = false;
    setBusy(true);
    setProgress(0);
    try {
      const doc = await openPdf(new Uint8Array(await f.arrayBuffer()));
      try {
        if (doc.numPages > MAX_PAGES) throw new Known(tr("This PDF has too many pages for this tool (maximum {0}).", String(MAX_PAGES)));
        const pages: TextItem[][] = [];
        for (let n = 1; n <= doc.numPages; n++) {
          if (cancelled.current) throw new Error("cancelled");
          const page = await doc.getPage(n);
          const content = await page.getTextContent();
          pages.push(
            content.items
              .filter((it) => typeof it.str === "string" && Array.isArray(it.transform))
              .map((it) => {
                const t = it.transform as number[];
                // transform = [a, b, c, d, e, f]: font size is the vertical scale, e/f the position.
                return { str: it.str as string, x: t[4], y: t[5], width: it.width ?? 0, size: Math.hypot(t[2], t[3]) || it.height || 10 };
              }),
          );
          page.cleanup();
          setProgress((n / doc.numPages) * 0.85);
        }
        const body = bodySizeOf(pages);
        const blocks: Block[][] = pages.map((p) => pageToBlocks(p, body));
        const empty = pages.filter((p) => !pageHasText(p)).length;
        const total = blocks.reduce((n, b) => n + b.length, 0);
        if (total === 0) throw new Known(tr("This PDF has no selectable text. It is probably a scan, so there is nothing to convert. Try the Image to Text tool to read it with OCR."));
        const blob = await blocksToDocx(blocks, fileBaseName(f.name));
        setProgress(1);
        if (mounted.current) setResult({ blob, pages: pages.length, blocks: total, empty });
      } finally {
        await doc.destroy();
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      setError(
        e instanceof Known || /^The PDF engine/.test(msg)
          ? msg
          : msg === "cancelled"
            ? tr("Cancelled. No file was created.")
            : pdfErrorCode(e) === "password"
              ? tr("This PDF is password-protected. Remove the password first, then try again.")
              : tr("This file could not be read. It may be damaged or not a real PDF."),
      );
    } finally {
      if (mounted.current) setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="application/pdf,.pdf" multiple={false} onFiles={(l) => convert(l[0])} title={file ? tr("Choose a different PDF") : tr("Drop a PDF here")} hint={tr("It never leaves your device.")} buttonLabel={tr("Choose PDF")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {busy && (
        <div role="status" aria-live="polite">
          <p className="mb-1 text-sm text-muted">{tr("Reading the text of your PDF…")}</p>
          <progress className="h-2 w-full" value={progress} max={1} />
          <button type="button" className="btn btn-sm mt-2" onClick={() => (cancelled.current = true)}>
            {tr("Cancel")}
          </button>
        </div>
      )}
      {result && file && (
        <div className="space-y-3 rounded-2xl border border-line bg-surface-2 p-4" aria-live="polite">
          <p className="font-semibold">{tr("Your Word document is ready")}</p>
          <p className="text-sm text-muted">
            {tr("{0} pages converted, {1} text blocks.", String(result.pages), String(result.blocks))} · {formatBytes(result.blob.size)}
          </p>
          {result.empty > 0 && <p className="text-sm text-muted">{tr("{0} pages had no selectable text (scanned pages or pictures) and were left blank.", String(result.empty))}</p>}
          <button type="button" className="btn btn-primary" onClick={() => downloadBlob(result.blob, `${fileBaseName(file.name)}.docx`)}>
            {tr("Download Word file (.docx)")}
          </button>
        </div>
      )}
      <p className="text-sm text-muted">{tr("Text, headings, paragraphs and bullet lists are converted. Pictures, tables and multi-column layouts are not rebuilt, so check the result. You can fix it in the Word Document Editor.")}</p>
    </div>
  );
}
