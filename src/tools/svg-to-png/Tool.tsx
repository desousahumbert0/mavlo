"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { svgIntrinsicSize } from "@/lib/svg-size";
import { createZip, uniqueNames } from "@/lib/zip";

type Source = { name: string; text: string; url: string; width: number; height: number };
type Out = { name: string; blob: Blob; url: string; w: number; h: number };

const WIDTHS = [0, 256, 512, 1024, 2048, 4096]; // 0 = original size

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("The SVG could not be drawn. It may reference external files or fonts."));
    img.src = url;
  });
}

export default function SvgToPng() {
  const tr = useTr();
  const [sources, setSources] = useState<Source[]>([]);
  const [widthChoice, setWidthChoice] = useState(1024);
  const [customWidth, setCustomWidth] = useState("");
  const [background, setBackground] = useState<"transparent" | "white" | "black">("transparent");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [outs, setOuts] = useState<Out[]>([]);
  const latest = useRef<Out[]>([]);
  latest.current = outs;
  const srcUrls = useRef<string[]>([]);
  useEffect(
    () => () => {
      latest.current.forEach((o) => URL.revokeObjectURL(o.url));
      srcUrls.current.forEach((u) => URL.revokeObjectURL(u));
    },
    [],
  );

  async function pick(list: File[]) {
    setError("");
    setOuts((prev) => {
      prev.forEach((o) => URL.revokeObjectURL(o.url));
      return [];
    });
    const next: Source[] = [];
    for (const f of list) {
      if (!/\.svg$/i.test(f.name) && f.type !== "image/svg+xml") {
        setError(tr("Please choose SVG files."));
        continue;
      }
      const text = await f.text();
      const size = svgIntrinsicSize(text);
      if (!size) {
        setError(tr("One SVG has no width, height or viewBox, so its size cannot be determined."));
        continue;
      }
      const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
      srcUrls.current.push(url);
      next.push({ name: f.name, text, url, width: size.width, height: size.height });
    }
    setSources(next);
  }

  function targetWidth(s: Source): number {
    const custom = Number(customWidth);
    const wanted = widthChoice === -1 ? (Number.isFinite(custom) && custom > 0 ? custom : s.width) : widthChoice === 0 ? s.width : widthChoice;
    return Math.max(1, Math.round(wanted));
  }

  async function run() {
    if (sources.length === 0) return;
    setError("");
    setBusy(true);
    const made: Out[] = [];
    try {
      for (const s of sources) {
        const img = await loadImage(s.url);
        const w = targetWidth(s);
        const h = Math.max(1, Math.round((w * s.height) / s.width));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error(tr("Your browser could not create the image canvas."));
        if (background !== "transparent") {
          ctx.fillStyle = background;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.drawImage(img, 0, 0, w, h);
        const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/png"));
        if (!blob) throw new Error(tr("The PNG could not be created."));
        made.push({ name: `${fileBaseName(s.name)}.png`, blob, url: URL.createObjectURL(blob), w, h });
      }
      setOuts(made);
    } catch (e) {
      made.forEach((o) => URL.revokeObjectURL(o.url));
      setError(e instanceof Error ? tr(e.message) : tr("The SVG could not be drawn. It may reference external files or fonts."));
    } finally {
      setBusy(false);
    }
  }

  async function zip() {
    const names = uniqueNames(outs.map((o) => o.name));
    const files = await Promise.all(outs.map(async (o, i) => ({ name: names[i], data: new Uint8Array(await o.blob.arrayBuffer()) })));
    downloadBlob(bytesToBlob(createZip(files), "application/zip"), "svg-to-png.zip");
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="image/svg+xml,.svg" multiple onFiles={pick} title={sources.length ? tr("Choose different SVGs") : tr("Drop SVG files here")} hint={tr("Converted on your device. Nothing is uploaded.")} buttonLabel={tr("Choose SVG")} />
      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}
      {sources.length > 0 && (
        <div className="space-y-4">
          <ul className="divide-y divide-line rounded-xl border border-line">
            {sources.map((s) => (
              <li key={s.name} className="flex flex-wrap items-center gap-3 px-4 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.url} alt={s.name} className="h-12 w-12 rounded border border-line bg-white object-contain" width={48} height={48} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{s.name}</p>
                  <p className="text-sm text-muted">
                    {Math.round(s.width)} × {Math.round(s.height)} px
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="sp-width">
                {tr("Output width")}
              </label>
              <select id="sp-width" className="input" value={widthChoice} disabled={busy} onChange={(e) => setWidthChoice(Number(e.target.value))}>
                {WIDTHS.map((w) => (
                  <option key={w} value={w}>
                    {w === 0 ? tr("Original size") : `${w} px`}
                  </option>
                ))}
                <option value={-1}>{tr("Custom width…")}</option>
              </select>
            </div>
            {widthChoice === -1 && (
              <div>
                <label className="label" htmlFor="sp-custom">
                  {tr("Width in pixels")}
                </label>
                <input id="sp-custom" className="input" inputMode="numeric" placeholder="800" value={customWidth} disabled={busy} onChange={(e) => setCustomWidth(e.target.value)} />
              </div>
            )}
            <div>
              <span className="label">{tr("Background")}</span>
              <div className="seg" role="group" aria-label={tr("Background")}>
                {(
                  [
                    { id: "transparent", label: "Transparent" },
                    { id: "white", label: "White" },
                    { id: "black", label: "Black" },
                  ] as const
                ).map((b) => (
                  <button key={b.id} type="button" aria-pressed={background === b.id} onClick={() => setBackground(b.id)}>
                    {tr(b.label)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-primary" disabled={busy} onClick={run}>
            {busy ? tr("Converting…") : tr("Convert to PNG")}
          </button>
        </div>
      )}
      {outs.length > 0 && (
        <div className="space-y-3" aria-live="polite">
          <ul className="divide-y divide-line rounded-xl border border-line">
            {outs.map((o) => (
              <li key={o.name} className="flex flex-wrap items-center gap-3 px-4 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.url} alt={o.name} className="h-12 w-12 rounded border border-line bg-white object-contain" width={48} height={48} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{o.name}</p>
                  <p className="text-sm text-muted">
                    {o.w} × {o.h} px · {formatBytes(o.blob.size)}
                  </p>
                </div>
                <button type="button" className="btn btn-sm" onClick={() => downloadBlob(o.blob, o.name)}>
                  {tr("Download")}
                </button>
              </li>
            ))}
          </ul>
          {outs.length > 1 && (
            <button type="button" className="btn btn-primary" onClick={zip}>
              {tr("Download all (ZIP)")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
