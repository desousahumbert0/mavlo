"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { openPdf, type PdfDocument } from "@/lib/pdfjs";
import { checkPdf, explainPdfError, pageRotationsOf, rotatePdfPages } from "@/lib/pdf-tools";

const MAX_PAGES = 200;
const THUMB_H = 168;

export default function RotatePdf() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [count, setCount] = useState(0);
  const [base, setBase] = useState<number[]>([]);
  const [added, setAdded] = useState<number[]>([]);
  const [thumbs, setThumbs] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const docRef = useRef<PdfDocument | null>(null);
  const baseRef = useRef<number[]>([]);

  useEffect(
    () => () => {
      docRef.current?.destroy().catch(() => undefined);
    },
    [],
  );

  /** Renders page i (1-based) as a thumbnail showing base + extra rotation, exactly as readers will show it. */
  async function renderThumb(doc: PdfDocument, i: number, extra: number): Promise<string> {
    const page = await doc.getPage(i);
    const total = (((baseRef.current[i - 1] ?? 0) + extra) % 360 + 360) % 360;
    const scale = THUMB_H / page.getViewport({ scale: 1, rotation: total }).height;
    const viewport = page.getViewport({ scale, rotation: total });
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    page.cleanup();
    return canvas.toDataURL("image/jpeg", 0.72);
  }

  async function pick(list: File[]) {
    const f = list[0];
    setError("");
    setFile(null);
    setThumbs([]);
    setAdded([]);
    setBase([]);
    setCount(0);
    if (docRef.current) {
      docRef.current.destroy().catch(() => undefined);
      docRef.current = null;
    }
    if (f.type !== "application/pdf" && !/\.pdf$/i.test(f.name)) return setError(tr("Please choose a PDF file."));
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      const rotations = await pageRotationsOf(data);
      if (rotations.length > MAX_PAGES) return setError(tr("This tool rotates up to {0} pages at a time.", MAX_PAGES));
      baseRef.current = rotations;
      setBytes(data);
      setBase(rotations);
      setAdded(rotations.map(() => 0));
      setCount(rotations.length);
      setFile(f);
      const doc = await openPdf(data);
      docRef.current = doc;
      const made: string[] = [];
      for (let i = 1; i <= doc.numPages; i++) made.push(await renderThumb(doc, i, 0));
      setThumbs(made);
    } catch (e) {
      setError(explainPdfError(e));
    }
  }

  async function rotateOne(i: number, dir: 1 | -1) {
    const next = (added[i] + dir * 90 + 360) % 360;
    setAdded((all) => all.map((r, k) => (k === i ? next : r)));
    const doc = docRef.current;
    if (doc) {
      const url = await renderThumb(doc, i + 1, next);
      setThumbs((all) => all.map((t, k) => (k === i ? url : t)));
    }
  }

  async function rotateAll(dir: 1 | -1) {
    const next = added.map((r) => (r + dir * 90 + 360) % 360);
    setAdded(next);
    const doc = docRef.current;
    if (doc) {
      const made: string[] = [];
      for (let i = 1; i <= count; i++) made.push(await renderThumb(doc, i, next[i - 1]));
      setThumbs(made);
    }
  }

  async function reset() {
    setAdded((all) => all.map(() => 0));
    const doc = docRef.current;
    if (doc) {
      const made: string[] = [];
      for (let i = 1; i <= count; i++) made.push(await renderThumb(doc, i, 0));
      setThumbs(made);
    }
  }

  const changed = added.some((r) => r !== 0);

  async function download() {
    if (!file || !bytes) return;
    setError("");
    setBusy(true);
    try {
      const out = await rotatePdfPages(bytes, added);
      const check = await checkPdf(out);
      if (!check.valid || check.pages !== count) throw new Error(tr("The result did not pass the validity check."));
      downloadBlob(bytesToBlob(out, "application/pdf"), `${fileBaseName(file.name)}-rotated.pdf`);
    } catch (e) {
      setError(e instanceof Error && /validity/.test(e.message) ? e.message : explainPdfError(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="application/pdf,.pdf" multiple={false} onFiles={pick} title={file ? tr("Choose a different PDF") : tr("Drop a PDF here")} hint={tr("Rotated on your device. Nothing is uploaded.")} buttonLabel={tr("Choose PDF")} />
      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}
      {file && (
        <div className="space-y-4">
          <p className="text-sm text-muted">
            {file.name} · {count} {count === 1 ? tr("page") : tr("pages")} · {formatBytes(file.size)}
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn" onClick={() => rotateAll(-1)}>
              {tr("Rotate all left")}
            </button>
            <button type="button" className="btn" onClick={() => rotateAll(1)}>
              {tr("Rotate all right")}
            </button>
            <button type="button" className="btn" disabled={!changed} onClick={reset}>
              {tr("Reset")}
            </button>
            <button type="button" className="btn btn-primary" disabled={busy || !changed} onClick={download}>
              {busy ? tr("Saving…") : tr("Download rotated PDF")}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {thumbs.map((url, i) => (
              <figure key={i} className="min-w-0 rounded-xl border border-line bg-surface p-2">
                <div className="flex h-44 items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt={tr("Page {0}", i + 1)} className="max-h-full max-w-full bg-white object-contain" />
                </div>
                <figcaption className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-muted">
                    {tr("Page {0}", i + 1)} · {(base[i] + added[i]) % 360}°
                  </span>
                  <span className="flex gap-1">
                    <button type="button" className="btn btn-sm" aria-label={tr("Rotate page {0} left", i + 1)} onClick={() => rotateOne(i, -1)}>
                      ⟲
                    </button>
                    <button type="button" className="btn btn-sm" aria-label={tr("Rotate page {0} right", i + 1)} onClick={() => rotateOne(i, 1)}>
                      ⟳
                    </button>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          {thumbs.length === 0 && <p className="text-sm text-muted">{tr("Preparing page previews…")}</p>}
        </div>
      )}
    </div>
  );
}
