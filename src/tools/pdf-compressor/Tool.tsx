"use client";

import { useTr } from "@/i18n/tr";
import { useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { renderPdfPages } from "@/lib/pdf-raster";
import { checkPdf, explainPdfError, optimizePdf, pageCountOf, pdfFromJpegPages, type RasterPage } from "@/lib/pdf-tools";

type Mode = "lossless" | "strong";
type Outcome = { smaller: boolean; blob: Blob; original: number; pages: number; mode: Mode };
const MAX_STRONG_PAGES = 300;

export default function PdfCompressor() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<Mode>("lossless");
  const [dpi, setDpi] = useState(150);
  const [quality, setQuality] = useState(70);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<[number, number] | null>(null);
  const [error, setError] = useState("");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const cancelled = useRef(false);

  function pick(list: File[]) {
    const f = list[0];
    setOutcome(null);
    setError("");
    if (f.type !== "application/pdf" && !/\.pdf$/i.test(f.name)) return setError(tr("Please choose a PDF file."));
    if (f.size === 0) return setError(tr("This file is empty."));
    setFile(f);
  }

  async function run() {
    if (!file) return;
    cancelled.current = false;
    setBusy(true);
    setError("");
    setOutcome(null);
    setProgress(null);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const pages = await pageCountOf(bytes);
      let out: Uint8Array;
      if (mode === "lossless") {
        out = await optimizePdf(bytes);
      } else {
        if (pages > MAX_STRONG_PAGES) throw new Error(tr("This method is limited to {0} pages at a time, and this document has {1}. Split it first, or use “Keep text”.", MAX_STRONG_PAGES, pages));
        const rasters: RasterPage[] = [];
        await renderPdfPages(
          bytes,
          { pages: Array.from({ length: pages }, (_, i) => i + 1), dpi, mime: "image/jpeg", quality: quality / 100, onProgress: (d, t) => setProgress([d, t]), shouldCancel: () => cancelled.current },
          async (p) => void rasters.push({ jpeg: new Uint8Array(await p.blob.arrayBuffer()), widthPx: p.width, heightPx: p.height, dpi: p.scale * 72 }),
        );
        out = await pdfFromJpegPages(rasters, dpi);
      }
      const check = await checkPdf(out);
      if (!check.valid || check.pages !== pages) throw new Error(tr("The compressed file did not pass the validity check, so it is not offered. Your original is unchanged."));
      setOutcome({ smaller: out.length < bytes.length, blob: bytesToBlob(out, "application/pdf"), original: bytes.length, pages, mode });
    } catch (e) {
      if (e instanceof Error && e.message === "cancelled") setError(tr("Cancelled."));
      else setError(e instanceof Error && /^(This method|The compressed file|The PDF engine|Your browser|A page)/.test(e.message) ? e.message : explainPdfError(e));
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  const saved = outcome ? Math.round(((outcome.original - outcome.blob.size) / outcome.original) * 1000) / 10 : 0;

  return (
    <div className="space-y-5">
      <FileDrop accept="application/pdf,.pdf" multiple={false} onFiles={pick} title={file ? tr("Choose a different PDF") : tr("Drop a PDF here")} hint={tr("Processed on your device. Nothing is uploaded.")} buttonLabel={tr("Choose PDF")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {file && (
        <div className="space-y-4">
          <p className="text-sm text-muted">
            {file.name} · {formatBytes(file.size)}
          </p>
          <fieldset className="space-y-2">
            <legend className="label">{tr("Method")}</legend>
            {(
              [
                ["lossless", tr("Keep text (gentle clean-up)"), tr("Nothing is lost. The saving is often small or zero.")],
                ["strong", tr("Smaller file (pages become images)"), tr("Can shrink scans a lot. Text is no longer selectable; links and forms are lost.")],
              ] as const
            ).map(([id, label, hint]) => (
              <label key={id} className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 ${mode === id ? "border-brand bg-brand/5" : "border-line"}`}>
                <input type="radio" name="pdfc-mode" className="mt-1 accent-[rgb(var(--brand))]" checked={mode === id} onChange={() => setMode(id)} />
                <span>
                  <span className="block font-medium">{label}</span>
                  <span className="block text-sm text-muted">{hint}</span>
                </span>
              </label>
            ))}
          </fieldset>
          {mode === "strong" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="pdfc-dpi">
                  {tr("Resolution")}
                </label>
                <select id="pdfc-dpi" className="input" value={dpi} onChange={(e) => setDpi(Number(e.target.value))}>
                  {[72, 100, 150, 200, 300].map((d) => (
                    <option key={d} value={d}>
                      {d} dpi
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="pdfc-q">
                  {tr("Image quality:")} {quality}%
                </label>
                <input id="pdfc-q" type="range" min={30} max={90} step={5} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full accent-[rgb(var(--brand))]" />
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" disabled={busy} onClick={run}>
              {busy ? tr("Compressing…") : tr("Compress PDF")}
            </button>
            {busy && mode === "strong" && (
              <button type="button" className="btn" onClick={() => (cancelled.current = true)}>
                {tr("Cancel")}
              </button>
            )}
          </div>
          {busy && progress && (
            <div aria-live="polite">
              <p className="text-sm text-muted">
                {tr("Page")} {progress[0]} of {progress[1]}
              </p>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={tr("Progress")} aria-valuemin={0} aria-valuemax={progress[1]} aria-valuenow={progress[0]}>
                <div className="h-full bg-brand" style={{ width: `${(progress[0] / progress[1]) * 100}%` }} />
              </div>
            </div>
          )}
        </div>
      )}

      {outcome && (
        <div className={`space-y-3 rounded-xl border p-4 ${outcome.smaller ? "border-brand/40 bg-brand/5" : "border-line"}`} aria-live="polite">
          <dl className="grid grid-cols-3 gap-3 text-center">
            <div>
              <dt className="text-xs text-muted">{tr("Original")}</dt>
              <dd className="text-lg font-semibold tabular-nums">{formatBytes(outcome.original)}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{tr("New")}</dt>
              <dd className="text-lg font-semibold tabular-nums">{formatBytes(outcome.blob.size)}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{tr("Change")}</dt>
              <dd className="text-lg font-semibold tabular-nums">{outcome.smaller ? `−${saved}%` : `+${Math.abs(saved)}%`}</dd>
            </div>
          </dl>
          <p className="text-sm">{tr("Checked: valid PDF with")} {outcome.pages} {outcome.pages === 1 ? "page" : "pages"}.</p>
          {outcome.smaller ? (
            <button type="button" className="btn btn-primary" onClick={() => downloadBlob(outcome.blob, `${fileBaseName(file?.name ?? "document")}-compressed.pdf`)}>
              {tr("Download compressed PDF")}
            </button>
          ) : (
            <p className="text-sm text-muted">
              {tr("No reduction was achieved, so the new file is not offered and your original stays as it is.")}{" "}
              {outcome.mode === "lossless" ? tr("You can try “Smaller file”, which can help with scans and image-heavy PDFs.") : tr("Mostly-text PDFs often grow when pages become images. Try a lower resolution or quality, or keep the original.")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
