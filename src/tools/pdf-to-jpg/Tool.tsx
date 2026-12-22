"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { parseRanges, rangesToIndices } from "@/lib/page-ranges";
import { renderPdfPages } from "@/lib/pdf-raster";
import { explainPdfError, pageCountOf } from "@/lib/pdf-tools";
import { createZip, uniqueNames } from "@/lib/zip";

type Img = { name: string; blob: Blob; url: string; page: number; w: number; h: number };
const MAX_PAGES = 200;

export default function PdfToJpg({ defaultMime }: { defaultMime?: "image/jpeg" | "image/png"; locale?: string } = {}) {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [count, setCount] = useState(0);
  const [spec, setSpec] = useState("");
  const [mime, setMime] = useState<"image/jpeg" | "image/png">(defaultMime ?? "image/jpeg");
  const [dpi, setDpi] = useState(150);
  const [quality, setQuality] = useState(85);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<[number, number] | null>(null);
  const [error, setError] = useState("");
  const [images, setImages] = useState<Img[]>([]);
  const cancelled = useRef(false);
  const latest = useRef<Img[]>([]);
  latest.current = images;
  useEffect(() => () => latest.current.forEach((i) => URL.revokeObjectURL(i.url)), []);

  function clearImages() {
    latest.current.forEach((i) => URL.revokeObjectURL(i.url));
    setImages([]);
  }

  async function pick(list: File[]) {
    const f = list[0];
    setError("");
    clearImages();
    setFile(null);
    if (f.type !== "application/pdf" && !/\.pdf$/i.test(f.name)) return setError(tr("Please choose a PDF file."));
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      setCount(await pageCountOf(data));
      setBytes(data);
      setFile(f);
      setSpec("");
    } catch (e) {
      setError(explainPdfError(e));
    }
  }

  async function run() {
    if (!file || !bytes) return;
    setError("");
    clearImages();
    let pages: number[];
    if (spec.trim() === "") pages = Array.from({ length: count }, (_, i) => i + 1);
    else {
      const parsed = parseRanges(spec, count);
      if (!parsed.ok) return setError(parsed.error);
      pages = rangesToIndices(parsed.ranges).map((i) => i + 1);
    }
    if (pages.length > MAX_PAGES) return setError(tr("Up to {0} pages can be converted at a time. You selected {1}. Choose a smaller range.", MAX_PAGES, pages.length));
    cancelled.current = false;
    setBusy(true);
    const ext = mime === "image/jpeg" ? "jpg" : "png";
    const base = fileBaseName(file.name);
    const pad = String(count).length;
    const made: Img[] = [];
    try {
      await renderPdfPages(
        bytes,
        { pages, dpi, mime, quality: quality / 100, onProgress: (d, t) => setProgress([d, t]), shouldCancel: () => cancelled.current },
        (p) => {
          made.push({ name: `${base}-page-${String(p.number).padStart(pad, "0")}.${ext}`, blob: p.blob, url: URL.createObjectURL(p.blob), page: p.number, w: p.width, h: p.height });
        },
      );
      setImages(made);
    } catch (e) {
      made.forEach((i) => URL.revokeObjectURL(i.url));
      if (e instanceof Error && e.message === "cancelled") setError(tr("Cancelled."));
      else setError(e instanceof Error && /^(The PDF engine|Your browser|A page)/.test(e.message) ? e.message : explainPdfError(e));
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  async function zip() {
    const names = uniqueNames(images.map((i) => i.name));
    const files = await Promise.all(images.map(async (i, k) => ({ name: names[k], data: new Uint8Array(await i.blob.arrayBuffer()) })));
    downloadBlob(bytesToBlob(createZip(files), "application/zip"), `${fileBaseName(file?.name ?? "pages")}-images.zip`);
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="application/pdf,.pdf" multiple={false} onFiles={pick} title={file ? tr("Choose a different PDF") : tr("Drop a PDF here")} hint={tr("Rendered on your device. Nothing is uploaded.")} buttonLabel={tr("Choose PDF")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {file && (
        <div className="space-y-4">
          <p className="text-sm text-muted">
            {file.name} · {count} {count === 1 ? "page" : "pages"} · {formatBytes(file.size)}
          </p>
          <div>
            <label className="label" htmlFor="pj-pages">
              {tr("Pages (empty = all)")}
            </label>
            <input id="pj-pages" className="input" value={spec} placeholder={tr("e.g. 1-3, 5, 8-end")} disabled={busy} onChange={(e) => setSpec(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <span className="label">{tr("Format")}</span>
              <div className="seg" role="group" aria-label={tr("Image format")}>
                <button type="button" aria-pressed={mime === "image/jpeg"} onClick={() => setMime("image/jpeg")}>
                  {tr("JPG")}
                </button>
                <button type="button" aria-pressed={mime === "image/png"} onClick={() => setMime("image/png")}>
                  {tr("PNG")}
                </button>
              </div>
            </div>
            <div>
              <label className="label" htmlFor="pj-dpi">
                {tr("Resolution")}
              </label>
              <select id="pj-dpi" className="input" value={dpi} disabled={busy} onChange={(e) => setDpi(Number(e.target.value))}>
                {[72, 100, 150, 200, 300].map((d) => (
                  <option key={d} value={d}>
                    {d} dpi
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="pj-q">
                {tr("JPG quality:")} {mime === "image/jpeg" ? `${quality}%` : "n/a"}
              </label>
              <input id="pj-q" type="range" min={40} max={100} step={5} value={quality} disabled={mime === "image/png" || busy} onChange={(e) => setQuality(Number(e.target.value))} className="w-full accent-[rgb(var(--brand))]" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" disabled={busy} onClick={run}>
              {busy ? tr("Converting…") : tr("Convert to images")}
            </button>
            {busy && (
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
      {images.length > 0 && (
        <div className="space-y-3" aria-live="polite">
          <ul className="divide-y divide-line rounded-xl border border-line">
            {images.map((i, k) => (
              <li key={i.name} className="flex flex-wrap items-center gap-3 px-4 py-3">
                {k < 12 && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={i.url} alt={`Page ${i.page}`} className="h-14 w-10 rounded border border-line bg-white object-contain" width={40} height={56} />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{i.name}</p>
                  <p className="text-sm text-muted">
                    {i.w} × {i.h} px · {formatBytes(i.blob.size)}
                  </p>
                </div>
                <button type="button" className="btn btn-sm" onClick={() => downloadBlob(i.blob, i.name)}>
                  {tr("Download")}
                </button>
              </li>
            ))}
          </ul>
          {images.length > 1 && (
            <button type="button" className="btn btn-primary" onClick={zip}>
              {tr("Download all (ZIP)")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
