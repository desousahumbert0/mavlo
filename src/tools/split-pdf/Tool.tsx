"use client";

import { useTr } from "@/i18n/tr";
import { useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { everyN, parseRanges, rangeLabel, rangesToIndices, type PageRange } from "@/lib/page-ranges";
import { checkPdf, explainPdfError, extractPages, pageCountOf } from "@/lib/pdf-tools";
import { createZip, uniqueNames } from "@/lib/zip";

type Mode = "extract" | "ranges" | "every" | "single";
type Part = { name: string; blob: Blob; pages: number; label: string };

export default function SplitPdf() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [count, setCount] = useState(0);
  const [mode, setMode] = useState<Mode>("extract");
  const [spec, setSpec] = useState("");
  const [n, setN] = useState("2");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [parts, setParts] = useState<Part[]>([]);

  async function pick(list: File[]) {
    const f = list[0];
    setError("");
    setParts([]);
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
    setParts([]);
    let ranges: PageRange[];
    if (mode === "single") ranges = everyN(count, 1);
    else if (mode === "every") {
      const size = Number(n);
      if (!Number.isInteger(size) || size < 1) return setError(tr("Enter a whole number of pages, such as 2."));
      ranges = everyN(count, size);
    } else {
      const parsed = parseRanges(spec, count);
      if (!parsed.ok) return setError(parsed.error);
      ranges = parsed.ranges;
    }
    setBusy(true);
    try {
      const base = fileBaseName(file.name);
      const groups = mode === "extract" ? [rangesToIndices(ranges)] : ranges.map((r) => rangesToIndices([r]));
      const labels = mode === "extract" ? [ranges.map(rangeLabel).join(", ")] : ranges.map(rangeLabel);
      const made: Part[] = [];
      for (let i = 0; i < groups.length; i++) {
        const out = await extractPages(bytes, groups[i]);
        const check = await checkPdf(out);
        if (!check.valid || check.pages !== groups[i].length) throw new Error(tr("A result did not pass the validity check."));
        made.push({ name: `${base}-pages-${labels[i].replace(/[^0-9a-z-]+/gi, "_")}.pdf`, blob: bytesToBlob(out, "application/pdf"), pages: check.pages, label: labels[i] });
      }
      setParts(made);
    } catch (e) {
      setError(e instanceof Error && /validity/.test(e.message) ? e.message : explainPdfError(e));
    } finally {
      setBusy(false);
    }
  }

  async function zip() {
    const names = uniqueNames(parts.map((p) => p.name));
    const files = await Promise.all(parts.map(async (p, i) => ({ name: names[i], data: new Uint8Array(await p.blob.arrayBuffer()) })));
    downloadBlob(bytesToBlob(createZip(files), "application/zip"), `${fileBaseName(file?.name ?? "document")}-split.zip`);
  }

  const MODES: { id: Mode; label: string }[] = [
    { id: "extract", label: tr("Extract pages") },
    { id: "ranges", label: tr("Split by ranges") },
    { id: "every", label: tr("Every N pages") },
    { id: "single", label: tr("Each page") },
  ];

  return (
    <div className="space-y-5">
      <FileDrop accept="application/pdf,.pdf" multiple={false} onFiles={pick} title={file ? tr("Choose a different PDF") : tr("Drop a PDF here")} hint={tr("Split on your device. Nothing is uploaded.")} buttonLabel={tr("Choose PDF")} />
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
          <div className="seg flex-wrap" role="group" aria-label={tr("Split method")}>
            {MODES.map((m) => (
              <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => (setMode(m.id), setParts([]), setError(""))}>
                {tr(m.label)}
              </button>
            ))}
          </div>
          {(mode === "extract" || mode === "ranges") && (
            <div>
              <label className="label" htmlFor="sp-spec">
                {mode === "extract" ? tr("Pages to extract") : tr("Ranges, one file each")}
              </label>
              <input id="sp-spec" className="input" value={spec} placeholder={mode === "extract" ? tr("e.g. 1-3, 5, 8-end") : tr("e.g. 1-3, 4-6, 7-end")} onChange={(e) => setSpec(e.target.value)} />
              <p className="mt-1 text-xs text-muted">{tr("Separate items with commas. “end” means the last page (")}{count}).</p>
            </div>
          )}
          {mode === "every" && (
            <div className="max-w-xs">
              <label className="label" htmlFor="sp-n">
                {tr("Pages per file")}
              </label>
              <input id="sp-n" className="input" inputMode="numeric" value={n} onChange={(e) => setN(e.target.value)} />
            </div>
          )}
          {mode === "single" && <p className="text-sm text-muted">{tr("Creates")} {count} {tr("files with one page each.")}</p>}
          <button type="button" className="btn btn-primary" disabled={busy} onClick={run}>
            {busy ? tr("Splitting…") : tr("Split PDF")}
          </button>
        </div>
      )}
      {parts.length > 0 && (
        <div className="space-y-3" aria-live="polite">
          <p className="font-semibold">
            {parts.length} {parts.length === 1 ? "file" : "files"} {tr("ready, all checked as valid PDFs")}
          </p>
          <ul className="divide-y divide-line rounded-xl border border-line">
            {parts.map((p) => (
              <li key={p.name} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{p.name}</p>
                  <p className="text-sm text-muted">
                    {tr("Pages")} {p.label} · {p.pages} {p.pages === 1 ? "page" : "pages"} · {formatBytes(p.blob.size)}
                  </p>
                </div>
                <button type="button" className="btn btn-sm" onClick={() => downloadBlob(p.blob, p.name)}>
                  {tr("Download")}
                </button>
              </li>
            ))}
          </ul>
          {parts.length > 1 && (
            <button type="button" className="btn btn-primary" onClick={zip}>
              {tr("Download all (ZIP)")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
