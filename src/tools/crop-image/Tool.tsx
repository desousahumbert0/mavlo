"use client";

import { useTr } from "@/i18n/tr";
import { useCallback, useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { RATIOS, fitRect, moveRect, ratioValue, resizeRect, roundRect, turnedSize, type Handle, type RatioId, type Rect, type Turn } from "@/lib/crop";
import { downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { MAX_CANVAS_PIXELS, MAX_CANVAS_SIDE } from "@/lib/image";

type Mime = "image/png" | "image/jpeg" | "image/webp";
const EXT: Record<Mime, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
const HANDLES: Handle[] = ["nw", "ne", "sw", "se"];

/** Draws the source image turned and flipped onto a canvas of the turned size. */
function drawTurned(src: ImageBitmap, turn: Turn, flip: boolean, canvas: HTMLCanvasElement) {
  const { w, h } = turnedSize(src.width, src.height, turn);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate((turn * Math.PI) / 180);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(src, -src.width / 2, -src.height / 2);
  ctx.restore();
}

export default function CropImage() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [bitmap, setBitmap] = useState<ImageBitmap | null>(null);
  const [turn, setTurn] = useState<Turn>(0);
  const [flip, setFlip] = useState(false);
  const [ratio, setRatio] = useState<RatioId>("1:1");
  const [rect, setRect] = useState<Rect | null>(null);
  const [mime, setMime] = useState<Mime>("image/png");
  const [quality, setQuality] = useState(90);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ url: string; blob: Blob; w: number; h: number } | null>(null);
  const view = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ kind: "move" | Handle; px: number; py: number; start: Rect } | null>(null);

  const size = bitmap ? turnedSize(bitmap.width, bitmap.height, turn) : null;

  useEffect(() => () => bitmap?.close(), [bitmap]);
  useEffect(() => () => (result ? URL.revokeObjectURL(result.url) : undefined), [result]);

  // Redraw the turned image whenever the turn or flip changes, and reset the crop box to fit.
  useEffect(() => {
    if (!bitmap || !view.current) return;
    try {
      drawTurned(bitmap, turn, flip, view.current);
    } catch {
      setError(tr("Your browser could not draw this image."));
      return;
    }
    const s = turnedSize(bitmap.width, bitmap.height, turn);
    setRect(fitRect(s.w, s.h, ratioValue(ratio)));
    setResult(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bitmap, turn, flip]);

  function pickRatio(id: RatioId) {
    setRatio(id);
    if (size) setRect(fitRect(size.w, size.h, ratioValue(id)));
    setResult(null);
  }

  async function pick(list: File[]) {
    const f = list[0];
    setError("");
    setResult(null);
    if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name)) return setError(tr("Please choose an image file (JPG, PNG, WebP or similar)."));
    try {
      const bm = await createImageBitmap(f, { imageOrientation: "from-image" });
      if (bm.width > MAX_CANVAS_SIDE || bm.height > MAX_CANVAS_SIDE || bm.width * bm.height > MAX_CANVAS_PIXELS) {
        bm.close();
        return setError(tr("This image is too large for a browser to edit. Reduce its size first."));
      }
      setBitmap(bm);
      setFile(f);
      setTurn(0);
      setFlip(false);
      setMime(f.type === "image/jpeg" ? "image/jpeg" : "image/png");
    } catch {
      setError(tr("This image could not be read."));
    }
  }

  /** Converts a pointer position to image pixels using the on-screen size of the canvas. */
  const toImage = useCallback(
    (e: { clientX: number; clientY: number }) => {
      const el = view.current;
      if (!el || !size) return { x: 0, y: 0 };
      const b = el.getBoundingClientRect();
      return { x: ((e.clientX - b.left) / b.width) * size.w, y: ((e.clientY - b.top) / b.height) * size.h };
    },
    [size],
  );

  function down(kind: "move" | Handle, e: React.PointerEvent) {
    if (!rect) return;
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const p = toImage(e);
    drag.current = { kind, px: p.x, py: p.y, start: rect };
  }
  function move(e: React.PointerEvent) {
    const d = drag.current;
    if (!d || !size) return;
    const p = toImage(e);
    if (d.kind === "move") setRect(moveRect(d.start, p.x - d.px, p.y - d.py, size.w, size.h));
    else setRect(resizeRect(d.start, d.kind, p.x, p.y, size.w, size.h, ratioValue(ratio)));
    setResult(null);
  }
  function up() {
    drag.current = null;
  }
  function nudge(e: React.KeyboardEvent) {
    if (!rect || !size) return;
    const step = e.shiftKey ? 10 : 1;
    const d: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const v = d[e.key];
    if (!v) return;
    e.preventDefault();
    setRect(moveRect(rect, v[0], v[1], size.w, size.h));
    setResult(null);
  }

  async function crop() {
    if (!bitmap || !rect || !size) return;
    setBusy(true);
    setError("");
    try {
      const full = document.createElement("canvas");
      drawTurned(bitmap, turn, flip, full);
      const r = roundRect(rect);
      const out = document.createElement("canvas");
      out.width = r.w;
      out.height = r.h;
      const ctx = out.getContext("2d");
      if (!ctx) throw new Error("canvas");
      if (mime === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, r.w, r.h);
      }
      ctx.drawImage(full, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
      full.width = 0;
      const blob = await new Promise<Blob | null>((res) => out.toBlob(res, mime, quality / 100));
      out.width = 0;
      if (!blob || blob.type !== mime) throw new Error("encode");
      setResult({ blob, url: URL.createObjectURL(blob), w: r.w, h: r.h });
    } catch {
      setError(tr("The image could not be cropped. Try another output format."));
    } finally {
      setBusy(false);
    }
  }

  const pct = (n: number, total: number) => `${(n / total) * 100}%`;

  return (
    <div className="space-y-5">
      <FileDrop accept="image/*" multiple={false} onFiles={pick} title={file ? tr("Choose a different image") : tr("Drop an image here")} hint={tr("JPG, PNG, WebP and more. It never leaves your device.")} buttonLabel={tr("Choose image")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {file && bitmap && size && rect && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="seg flex-wrap" role="group" aria-label={tr("Aspect ratio")}>
              {RATIOS.map((r) => (
                <button key={r.id} type="button" aria-pressed={ratio === r.id} onClick={() => pickRatio(r.id)}>
                  {r.id === "free" ? tr("Free") : r.id}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-sm" onClick={() => setTurn(((turn + 270) % 360) as Turn)}>
              ↺ {tr("Rotate left")}
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setTurn(((turn + 90) % 360) as Turn)}>
              ↻ {tr("Rotate right")}
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setFlip((f) => !f)} aria-pressed={flip}>
              ⇋ {tr("Flip horizontally")}
            </button>
          </div>

          <div className="flex justify-center rounded-xl border border-line bg-surface-2 p-2">
            <div ref={stage} className="relative inline-block max-w-full touch-none select-none" style={{ lineHeight: 0 }}>
              <canvas ref={view} className="block h-auto max-h-[70vh] max-w-full" style={{ width: Math.min(size.w, 900) }} aria-label={tr("Image preview")} />
              {/* darkened outside area built from four bars so the crop box stays clear */}
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute bg-black/55" style={{ left: 0, top: 0, width: "100%", height: pct(rect.y, size.h) }} />
                <div className="absolute bg-black/55" style={{ left: 0, top: pct(rect.y + rect.h, size.h), width: "100%", bottom: 0 }} />
                <div className="absolute bg-black/55" style={{ left: 0, top: pct(rect.y, size.h), width: pct(rect.x, size.w), height: pct(rect.h, size.h) }} />
                <div className="absolute bg-black/55" style={{ left: pct(rect.x + rect.w, size.w), top: pct(rect.y, size.h), right: 0, height: pct(rect.h, size.h) }} />
              </div>
              <div
                role="application"
                tabIndex={0}
                aria-label={tr("Crop area. Drag it, or use the arrow keys to move it.")}
                className="absolute cursor-move border-2 border-white outline outline-1 outline-black/40"
                style={{ left: pct(rect.x, size.w), top: pct(rect.y, size.h), width: pct(rect.w, size.w), height: pct(rect.h, size.h) }}
                onPointerDown={(e) => down("move", e)}
                onPointerMove={move}
                onPointerUp={up}
                onKeyDown={nudge}
              >
                <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: "linear-gradient(to right, transparent 33.2%, rgba(255,255,255,.5) 33.3%, transparent 33.5%, transparent 66.5%, rgba(255,255,255,.5) 66.7%, transparent 66.8%), linear-gradient(to bottom, transparent 33.2%, rgba(255,255,255,.5) 33.3%, transparent 33.5%, transparent 66.5%, rgba(255,255,255,.5) 66.7%, transparent 66.8%)" }} />
                {HANDLES.map((h) => (
                  <span
                    key={h}
                    onPointerDown={(e) => down(h, e)}
                    onPointerMove={move}
                    onPointerUp={up}
                    className="absolute h-5 w-5 rounded-full border-2 border-white bg-brand shadow"
                    style={{ left: h.endsWith("w") ? 0 : "100%", top: h.startsWith("n") ? 0 : "100%", transform: "translate(-50%, -50%)", cursor: h === "nw" || h === "se" ? "nwse-resize" : "nesw-resize", touchAction: "none" }}
                  />
                ))}
              </div>
            </div>
          </div>
          <p className="text-sm text-muted">
            {tr("Crop size")}: {Math.round(rect.w)} × {Math.round(rect.h)} px · {tr("Original")}: {bitmap.width} × {bitmap.height} px
          </p>

          <div className="grid max-w-md grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="cr-format">
                {tr("Save as")}
              </label>
              <select id="cr-format" className="input" value={mime} onChange={(e) => setMime(e.target.value as Mime)}>
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
            {mime !== "image/png" && (
              <div>
                <label className="label" htmlFor="cr-q">
                  {tr("Quality")}: {quality}%
                </label>
                <input id="cr-q" type="range" min={50} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full" />
              </div>
            )}
          </div>
          <button type="button" className="btn btn-primary" disabled={busy} onClick={crop}>
            {busy ? tr("Cropping…") : tr("Crop image")}
          </button>

          {result && (
            <div className="space-y-3" aria-live="polite">
              <p className="text-sm text-muted">
                {result.w} × {result.h} px · {formatBytes(result.blob.size)}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={result.url} alt={tr("Cropped image")} className="max-h-72 max-w-full rounded-lg border border-line" />
              <button type="button" className="btn btn-primary" onClick={() => downloadBlob(result.blob, `${fileBaseName(file.name)}-cropped.${EXT[mime]}`)}>
                {tr("Download")}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
