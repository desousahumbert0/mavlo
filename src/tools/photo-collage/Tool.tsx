"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { COLLAGE_RATIOS, canvasSize, coverCrop, gridCells } from "@/lib/collage";
import { downloadBlob } from "@/lib/download";
import { formatBytes } from "@/lib/format";

type Photo = { id: number; file: File; bitmap: ImageBitmap };
type Mime = "image/png" | "image/jpeg";
const LAYOUTS: [number, number][] = [
  [2, 1], [1, 2], [2, 2], [3, 1], [1, 3], [3, 2], [2, 3], [3, 3], [4, 2], [4, 3], [4, 4],
];
const WIDTHS = [1080, 1600, 2400];
const MAX_PHOTOS = 24;
let counter = 0;

export default function PhotoCollage() {
  const tr = useTr();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [layout, setLayout] = useState<[number, number]>([2, 2]);
  const [ratio, setRatio] = useState<(typeof COLLAGE_RATIOS)[number]["id"]>("1:1");
  const [gap, setGap] = useState(12);
  const [pad, setPad] = useState(12);
  const [radius, setRadius] = useState(0);
  const [bg, setBg] = useState("#ffffff");
  const [width, setWidth] = useState(1600);
  const [mime, setMime] = useState<Mime>("image/jpeg");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [size, setSize] = useState("");
  const view = useRef<HTMLCanvasElement>(null);

  useEffect(() => () => photos.forEach((p) => p.bitmap.close()), []); // eslint-disable-line react-hooks/exhaustive-deps

  const [cols, rows] = layout;
  const cellCount = cols * rows;

  async function add(list: File[]) {
    setError("");
    const ok = list.filter((f) => /^image\//.test(f.type) || /\.(jpe?g|png|webp|bmp)$/i.test(f.name));
    if (ok.length < list.length) setError(tr("Some files were skipped because they are not images."));
    const room = MAX_PHOTOS - photos.length;
    const added: Photo[] = [];
    for (const file of ok.slice(0, Math.max(0, room))) {
      try {
        added.push({ id: ++counter, file, bitmap: await createImageBitmap(file, { imageOrientation: "from-image" }) });
      } catch {
        setError(tr("Some images could not be read."));
      }
    }
    setPhotos((cur) => [...cur, ...added]);
  }

  /** Paints the collage on a canvas at the given pixel width. */
  function paint(canvas: HTMLCanvasElement, w: number) {
    const r = COLLAGE_RATIOS.find((x) => x.id === ratio) ?? COLLAGE_RATIOS[0];
    const { width: cw, height: ch } = canvasSize(r.w, r.h, w);
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);
    const k = cw / 1000; // gaps and padding are expressed for a 1000 px wide collage
    const cells = gridCells(cols, rows, cw, ch, gap * k, pad * k);
    cells.forEach((cell, i) => {
      const p = photos[i];
      ctx.save();
      ctx.beginPath();
      const rr = Math.min(radius * k, cell.w / 2, cell.h / 2);
      if (typeof ctx.roundRect === "function") ctx.roundRect(cell.x, cell.y, cell.w, cell.h, rr);
      else ctx.rect(cell.x, cell.y, cell.w, cell.h);
      ctx.clip();
      if (p) {
        const c = coverCrop(p.bitmap.width, p.bitmap.height, cell.w, cell.h);
        ctx.drawImage(p.bitmap, c.x, c.y, c.w, c.h, cell.x, cell.y, cell.w, cell.h);
      } else {
        ctx.fillStyle = "rgba(128,128,128,0.18)";
        ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
      }
      ctx.restore();
    });
  }

  useEffect(() => {
    if (view.current) {
      try {
        paint(view.current, 800);
      } catch {
        setError(tr("Your browser could not draw the collage."));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos, layout, ratio, gap, pad, radius, bg]);

  const move = (i: number, d: number) =>
    setPhotos((cur) => {
      const j = i + d;
      if (j < 0 || j >= cur.length) return cur;
      const next = [...cur];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  const remove = (id: number) =>
    setPhotos((cur) => {
      cur.find((p) => p.id === id)?.bitmap.close();
      return cur.filter((p) => p.id !== id);
    });
  const shuffle = () =>
    setPhotos((cur) => {
      const a = [...cur];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    });

  async function download() {
    setBusy(true);
    setError("");
    try {
      const c = document.createElement("canvas");
      paint(c, width);
      const blob = await new Promise<Blob | null>((r) => c.toBlob(r, mime, 0.92));
      c.width = 0;
      if (!blob || blob.type !== mime) throw new Error("encode");
      downloadBlob(blob, `collage.${mime === "image/png" ? "png" : "jpg"}`);
      setError("");
      setSize(formatBytes(blob.size));
    } catch {
      setError(tr("The collage could not be saved. Try a smaller width."));
    } finally {
      setBusy(false);
    }
  }
  const extra = photos.length - cellCount;

  return (
    <div className="space-y-5">
      <FileDrop accept="image/*" onFiles={add} title={tr("Drop your photos here")} hint={tr("JPG, PNG or WebP. They never leave your device.")} buttonLabel={tr("Choose photos")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div className="flex justify-center rounded-xl border border-line bg-surface-2 p-2">
          <canvas ref={view} className="h-auto max-h-[34rem] max-w-full" aria-label={tr("Collage preview")} />
        </div>
        <div className="space-y-4">
          <div>
            <span className="label">{tr("Layout (columns × rows)")}</span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={tr("Layout")}>
              {LAYOUTS.map(([c, r]) => (
                <button key={`${c}x${r}`} type="button" className="chip" aria-pressed={cols === c && rows === r} onClick={() => setLayout([c, r])} style={cols === c && rows === r ? { borderColor: "rgb(var(--brand))", background: "rgb(var(--brand-soft))" } : undefined}>
                  {c} × {r}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label" htmlFor="co-ratio">
              {tr("Shape")}
            </label>
            <select id="co-ratio" className="input" value={ratio} onChange={(e) => setRatio(e.target.value as typeof ratio)}>
              {COLLAGE_RATIOS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.id}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="co-gap">
                {tr("Gap")}: {gap}
              </label>
              <input id="co-gap" type="range" min={0} max={60} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="label" htmlFor="co-pad">
                {tr("Border")}: {pad}
              </label>
              <input id="co-pad" type="range" min={0} max={80} value={pad} onChange={(e) => setPad(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="label" htmlFor="co-radius">
                {tr("Rounded corners")}: {radius}
              </label>
              <input id="co-radius" type="range" min={0} max={80} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="label" htmlFor="co-bg">
                {tr("Background")}
              </label>
              <input id="co-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-20 rounded-lg border border-line" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="co-width">
                {tr("Width")}
              </label>
              <select id="co-width" className="input" value={width} onChange={(e) => setWidth(Number(e.target.value))}>
                {WIDTHS.map((w) => (
                  <option key={w} value={w}>
                    {w} px
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="co-format">
                {tr("Save as")}
              </label>
              <select id="co-format" className="input" value={mime} onChange={(e) => setMime(e.target.value as Mime)}>
                <option value="image/jpeg">JPG</option>
                <option value="image/png">PNG</option>
              </select>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" disabled={busy || photos.length === 0} onClick={download}>
              {busy ? tr("Working…") : tr("Download collage")}
            </button>
            <button type="button" className="btn" disabled={photos.length < 2} onClick={shuffle}>
              {tr("Shuffle")}
            </button>
          </div>
          {size && <p className="text-sm text-muted">{tr("Saved ({0}).", size)}</p>}
        </div>
      </div>

      {photos.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-muted">
            {tr("{0} photos for {1} spaces.", String(photos.length), String(cellCount))} {extra > 0 ? tr("The last {0} do not fit. Choose a larger layout or remove some.", String(extra)) : ""}
          </p>
          <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-label={tr("Photos in order")}>
            {photos.map((p, i) => (
              <li key={p.id} className={`flex items-center gap-2 rounded-xl border bg-surface p-2 ${i >= cellCount ? "border-dashed border-line opacity-60" : "border-line"}`}>
                <span className="w-6 text-center text-sm font-semibold text-muted">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate text-sm" title={p.file.name}>
                  {p.file.name}
                </span>
                <button type="button" className="btn btn-sm" disabled={i === 0} onClick={() => move(i, -1)} aria-label={tr("Move earlier")}>
                  ↑
                </button>
                <button type="button" className="btn btn-sm" disabled={i === photos.length - 1} onClick={() => move(i, 1)} aria-label={tr("Move later")}>
                  ↓
                </button>
                <button type="button" className="btn btn-sm" onClick={() => remove(p.id)} aria-label={tr("Remove photo")}>
                  ✕
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
