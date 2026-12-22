"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { formatBytes } from "@/lib/format";
import type { OutputMime } from "@/lib/image";
import { FORMATS, conversionNotes, convertImage, formatLabel, outputName } from "@/lib/image-convert";
import { createZip, uniqueNames } from "@/lib/zip";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
let nextId = 1;

type Entry = { id: number; file: File; status: "ready" | "working" | "done" | "error"; blob?: Blob; name?: string; error?: string; alpha?: boolean };

export default function ImageConverter({ defaultTarget }: { defaultTarget?: OutputMime; locale?: string } = {}) {
  const tr = useTr();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [target, setTarget] = useState<OutputMime>(defaultTarget ?? "image/webp");
  const [quality, setQuality] = useState(90);
  const [busy, setBusy] = useState(false);
  const [skipped, setSkipped] = useState<string[]>([]);

  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to");
    const map: Record<string, OutputMime> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };
    if (to && map[to.toLowerCase()]) setTarget(map[to.toLowerCase()]);
  }, []);

  function add(list: File[]) {
    setSkipped(list.filter((f) => !ACCEPTED.includes(f.type)).map((f) => f.name));
    const ok = list.filter((f) => ACCEPTED.includes(f.type)).map<Entry>((file) => ({ id: nextId++, file, status: "ready" }));
    if (ok.length) setEntries((prev) => [...prev, ...ok.map((e) => ({ ...e }))]);
  }

  async function run() {
    setBusy(true);
    const ids = entries.map((e) => e.id);
    for (const id of ids) {
      const current = entries.find((e) => e.id === id);
      if (!current) continue;
      setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, status: "working", error: undefined } : e)));
      try {
        const r = await convertImage(current.file, target, quality / 100);
        setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, status: "done", blob: r.blob, name: outputName(current.file.name, target), alpha: r.hadTransparency } : e)));
      } catch (err) {
        setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, status: "error", error: err instanceof Error ? err.message : tr("This image could not be converted.") } : e)));
      }
    }
    setBusy(false);
  }

  async function zip() {
    const done = entries.filter((e) => e.blob && e.name);
    const names = uniqueNames(done.map((e) => e.name as string));
    const files = await Promise.all(done.map(async (e, i) => ({ name: names[i], data: new Uint8Array(await (e.blob as Blob).arrayBuffer()) })));
    downloadBlob(bytesToBlob(createZip(files), "application/zip"), "converted-images.zip");
  }

  const types = [...new Set(entries.map((e) => e.file.type))];
  const notes = [...new Set(types.flatMap((t) => conversionNotes(t, target, entries.some((e) => e.alpha) ? true : null)))];
  const doneCount = entries.filter((e) => e.status === "done").length;
  const lossy = target !== "image/png";

  return (
    <div className="space-y-5">
      <FileDrop accept="image/jpeg,image/png,image/webp" onFiles={add} title={tr("Drop images here")} hint={tr("JPG, PNG or WebP. Converted on your device.")} buttonLabel={tr("Choose images")} />
      {skipped.length > 0 && (
        <p className="alert-error" role="alert">
          {tr("Skipped (unsupported type):")} {skipped.join(", ")}. For iPhone HEIC photos, use the HEIC to JPG tool first.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <span className="label">{tr("Convert to")}</span>
          <div className="seg" role="group" aria-label={tr("Target format")}>
            {FORMATS.map((f) => (
              <button key={f.mime} type="button" aria-pressed={target === f.mime} onClick={() => setTarget(f.mime)}>
                {tr(f.label)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="label" htmlFor="ic2-q">
            {tr("Quality:")} {lossy ? `${quality}%` : tr("not used for PNG")}
          </label>
          <input id="ic2-q" type="range" min={40} max={100} step={5} value={quality} disabled={!lossy} onChange={(e) => setQuality(Number(e.target.value))} className="w-full accent-[rgb(var(--brand))]" />
        </div>
      </div>

      {entries.length > 0 && notes.length > 0 && (
        <ul className="list-disc space-y-1 rounded-xl border border-line bg-bg px-8 py-3 text-sm text-muted">
          {notes.map((n) => (
            <li key={n}>{tr(n)}</li>
          ))}
        </ul>
      )}

      {entries.length > 0 && (
        <div className="space-y-3" aria-live="polite">
          <ul className="divide-y divide-line rounded-xl border border-line">
            {entries.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{e.file.name}</p>
                  <p className={`text-sm ${e.status === "error" ? "text-danger" : "text-muted"}`}>
                    {e.status === "ready" && `${formatLabel(e.file.type)} · ${formatBytes(e.file.size)}`}
                    {e.status === "working" && tr("Converting…")}
                    {e.status === "done" && e.blob && `${formatLabel(e.file.type)} ${formatBytes(e.file.size)} → ${formatLabel(e.blob.type)} ${formatBytes(e.blob.size)}${e.alpha && target === "image/jpeg" ? tr(" · transparent areas became white") : ""}`}
                    {e.status === "error" && e.error ? tr(e.error) : null}
                  </p>
                </div>
                {e.status === "done" && e.blob && e.name && (
                  <button type="button" className="btn btn-sm" onClick={() => downloadBlob(e.blob as Blob, e.name as string)}>
                    {tr("Download")}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" className="btn" disabled={busy} onClick={() => setEntries([])}>
              {tr("Clear all")}
            </button>
            <button type="button" className="btn btn-primary" disabled={busy} onClick={run}>
              {busy ? tr("Converting…") : doneCount > 0 ? tr("Convert again") : tr("Convert {0} {1} to {2}", entries.length, entries.length === 1 ? "image" : "images", formatLabel(target))}
            </button>
            {doneCount > 1 && (
              <button type="button" className="btn" disabled={busy} onClick={zip}>
                {tr("Download all (ZIP)")}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
