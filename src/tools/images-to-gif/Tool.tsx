"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { downloadBlob } from "@/lib/download";
import { formatBytes } from "@/lib/format";
import { encodeGif } from "@/lib/gif";

type Item = { id: string; file: File; thumb: string };
const WIDTHS = [240, 320, 480, 640, 800];
const MAX_IMAGES = 120;
const MAX_MEMORY_MB = 500;
let counter = 0;

export default function ImagesToGif() {
  const tr = useTr();
  const [items, setItems] = useState<Item[]>([]);
  const [width, setWidth] = useState(480);
  const [delay, setDelay] = useState(500);
  const [fit, setFit] = useState<"contain" | "cover">("contain");
  const [bg, setBg] = useState("#ffffff");
  const [pingPong, setPingPong] = useState(false);
  const [dither, setDither] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ blob: Blob; url: string; frames: number } | null>(null);
  const cancelled = useRef(false);
  const thumbs = useRef<string[]>([]);

  useEffect(() => () => thumbs.current.forEach((u) => URL.revokeObjectURL(u)), []);
  useEffect(() => () => (result ? URL.revokeObjectURL(result.url) : undefined), [result]);

  function add(list: File[]) {
    setError("");
    setResult(null);
    const ok = list.filter((f) => /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name));
    if (ok.length < list.length) setError(tr("Some files were skipped because they are not images."));
    const room = MAX_IMAGES - items.length;
    if (ok.length > room) setError(tr("You can use up to {0} images.", String(MAX_IMAGES)));
    const added = ok.slice(0, Math.max(0, room)).map((file) => {
      const thumb = URL.createObjectURL(file);
      thumbs.current.push(thumb);
      return { id: `i${++counter}`, file, thumb };
    });
    setItems((cur) => [...cur, ...added]);
  }
  const move = (i: number, d: number) =>
    setItems((cur) => {
      const j = i + d;
      if (j < 0 || j >= cur.length) return cur;
      const next = [...cur];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  const remove = (id: string) => {
    setItems((cur) => cur.filter((x) => x.id !== id));
    setResult(null);
  };

  const frameCount = items.length === 0 ? 0 : pingPong && items.length > 2 ? items.length * 2 - 2 : items.length;

  async function build() {
    if (items.length < 2) return setError(tr("Add at least two images to make an animation."));
    cancelled.current = false;
    setBusy(true);
    setError("");
    setResult(null);
    setProgress(0);
    try {
      setStage(tr("Preparing the images…"));
      const first = await createImageBitmap(items[0].file, { imageOrientation: "from-image" });
      const height = Math.max(1, Math.round((width * first.height) / first.width));
      first.close();
      const mem = (width * height * 4 * frameCount) / 1048576;
      if (mem > MAX_MEMORY_MB) throw new Error(tr("This would need too much memory. Use fewer images or a smaller width."));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error(tr("Your browser could not create a drawing surface."));
      const frames: Uint8ClampedArray[] = [];
      for (let i = 0; i < items.length; i++) {
        if (cancelled.current) throw new Error("cancelled");
        const bm = await createImageBitmap(items[i].file, { imageOrientation: "from-image" });
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);
        const scale = fit === "contain" ? Math.min(width / bm.width, height / bm.height) : Math.max(width / bm.width, height / bm.height);
        const dw = bm.width * scale;
        const dh = bm.height * scale;
        ctx.drawImage(bm, (width - dw) / 2, (height - dh) / 2, dw, dh);
        bm.close();
        frames.push(new Uint8ClampedArray(ctx.getImageData(0, 0, width, height).data));
        setProgress(((i + 1) / items.length) * 0.4);
      }
      const ordered = pingPong && frames.length > 2 ? [...frames, ...frames.slice(1, -1).reverse()] : frames;
      setStage(tr("Building the GIF…"));
      const gif = await encodeGif(ordered, width, height, { delayMs: delay, dither, onProgress: (d, t) => setProgress(0.4 + (d / t) * 0.6), shouldCancel: () => cancelled.current });
      const blob = new Blob([gif as BlobPart], { type: "image/gif" });
      setResult({ blob, url: URL.createObjectURL(blob), frames: ordered.length });
    } catch (e) {
      setError(e instanceof Error && e.message === "cancelled" ? tr("Cancelled. No file was created.") : e instanceof Error ? e.message : tr("The GIF could not be created."));
    } finally {
      setBusy(false);
      setStage("");
    }
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="image/*" onFiles={add} title={tr("Drop your images here")} hint={tr("JPG, PNG, WebP and more. Add them in any order, then arrange them.")} buttonLabel={tr("Choose images")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {items.length > 0 && (
        <div className="space-y-5">
          <ol className="grid gap-2 sm:grid-cols-2" aria-label={tr("Frames, in playback order")}>
            {items.map((it, i) => (
              <li key={it.id} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-2">
                <span className="w-6 text-center text-sm font-semibold text-muted">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.thumb} alt="" className="h-12 w-12 rounded-md border border-line object-cover" />
                <span className="min-w-0 flex-1 truncate text-sm" title={it.file.name}>
                  {it.file.name}
                </span>
                <button type="button" className="btn btn-sm" disabled={i === 0} onClick={() => move(i, -1)} aria-label={tr("Move earlier")}>
                  ↑
                </button>
                <button type="button" className="btn btn-sm" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label={tr("Move later")}>
                  ↓
                </button>
                <button type="button" className="btn btn-sm" onClick={() => remove(it.id)} aria-label={tr("Remove image")}>
                  ✕
                </button>
              </li>
            ))}
          </ol>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="label" htmlFor="ig-width">
                {tr("Width")}
              </label>
              <select id="ig-width" className="input" value={width} onChange={(e) => setWidth(Number(e.target.value))}>
                {WIDTHS.map((w) => (
                  <option key={w} value={w}>
                    {w} px
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="ig-delay">
                {tr("Time per image")}: {(delay / 1000).toFixed(2)} s
              </label>
              <input id="ig-delay" type="range" min={50} max={3000} step={50} value={delay} onChange={(e) => setDelay(Number(e.target.value))} className="w-full" />
              <p className="text-xs text-muted">{tr("Faster on the left, slower on the right.")}</p>
            </div>
            <div>
              <label className="label" htmlFor="ig-fit">
                {tr("Images of a different shape")}
              </label>
              <select id="ig-fit" className="input" value={fit} onChange={(e) => setFit(e.target.value as "contain" | "cover")}>
                <option value="contain">{tr("Fit inside, with bars")}</option>
                <option value="cover">{tr("Fill the frame, cropping")}</option>
              </select>
            </div>
            {fit === "contain" && (
              <div>
                <label className="label" htmlFor="ig-bg">
                  {tr("Bar colour")}
                </label>
                <input id="ig-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-11 w-24 rounded-lg border border-line bg-surface" />
              </div>
            )}
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={pingPong} onChange={(e) => setPingPong(e.target.checked)} />
              {tr("Play forward and back")}
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={dither} onChange={(e) => setDither(e.target.checked)} />
              {tr("Better colours (larger file)")}
            </label>
          </div>
          <p className="text-sm text-muted">
            {tr("{0} frames, {1} px wide.", String(frameCount), String(width))}
          </p>

          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" disabled={busy || items.length < 2} onClick={build}>
              {busy ? tr("Working…") : tr("Create GIF")}
            </button>
            {busy && (
              <button type="button" className="btn" onClick={() => (cancelled.current = true)}>
                {tr("Cancel")}
              </button>
            )}
            {!busy && (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setItems([]);
                  setResult(null);
                }}
              >
                {tr("Clear all")}
              </button>
            )}
          </div>
          {busy && (
            <div role="status" aria-live="polite">
              <p className="mb-1 text-sm text-muted">{stage}</p>
              <progress className="h-2 w-full" value={progress} max={1} />
            </div>
          )}
          {result && (
            <div className="space-y-3" aria-live="polite">
              <p className="text-sm text-muted">
                {tr("{0} frames", String(result.frames))} · {formatBytes(result.blob.size)}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={result.url} alt={tr("Your animated GIF")} className="max-h-80 max-w-full rounded-lg border border-line" />
              <button type="button" className="btn btn-primary" onClick={() => downloadBlob(result.blob, "animation.gif")}>
                {tr("Download GIF")}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
