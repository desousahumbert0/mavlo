"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { MAX_CANVAS_PIXELS, MAX_CANVAS_SIDE } from "@/lib/image";
import { POSITIONS, fontSizeFor, placeBox, tileCenters, type Position } from "@/lib/watermark";
import { createZip, uniqueNames } from "@/lib/zip";

type Mime = "image/png" | "image/jpeg" | "image/webp";
const EXT: Record<Mime, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
const MAX_FILES = 50;
const ARROWS: Record<Position, string> = { tl: "↖", tc: "↑", tr: "↗", ml: "←", mc: "•", mr: "→", bl: "↙", bc: "↓", br: "↘" };

type Settings = { kind: "text" | "logo"; text: string; color: string; sizePct: number; opacity: number; angle: number; pos: Position; tile: boolean; margin: number; font: string };

/** Draws the image and then the watermark on a canvas of the image's own size. */
async function render(file: File, s: Settings, logo: ImageBitmap | null, mime: Mime, quality: number): Promise<{ blob: Blob; canvas: HTMLCanvasElement }> {
  const bm = await createImageBitmap(file, { imageOrientation: "from-image" });
  if (bm.width > MAX_CANVAS_SIDE || bm.height > MAX_CANVAS_SIDE || bm.width * bm.height > MAX_CANVAS_PIXELS) {
    bm.close();
    throw new Error("too-large");
  }
  const canvas = document.createElement("canvas");
  canvas.width = bm.width;
  canvas.height = bm.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  if (mime === "image/jpeg") {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(bm, 0, 0);
  const W = bm.width;
  const H = bm.height;
  bm.close();
  ctx.globalAlpha = s.opacity / 100;
  let mw = 0;
  let mh = 0;
  let paint: (cx: number, cy: number) => void = () => undefined;
  if (s.kind === "text" && s.text.trim() !== "") {
    const px = fontSizeFor(W, H, s.sizePct);
    ctx.font = `700 ${px}px ${s.font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    mw = ctx.measureText(s.text).width;
    mh = px * 1.15;
    paint = (cx, cy) => {
      ctx.fillStyle = s.color;
      ctx.fillText(s.text, cx, cy);
    };
  } else if (s.kind === "logo" && logo) {
    mw = (W * s.sizePct) / 100 * 2;
    mh = (mw * logo.height) / logo.width;
    paint = (cx, cy) => ctx.drawImage(logo, cx - mw / 2, cy - mh / 2, mw, mh);
  }
  if (mw > 0) {
    const m = (Math.min(W, H) * s.margin) / 100;
    const place = (cx: number, cy: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((s.angle * Math.PI) / 180);
      paint(0, 0);
      ctx.restore();
    };
    if (s.tile) {
      for (const t of tileCenters(W, H, mw, mh, mw * 0.6, mh * 2)) place(t.x, t.y);
    } else {
      const p = placeBox(s.pos, W, H, mw, mh, m);
      place(p.x + mw / 2, p.y + mh / 2);
    }
  }
  ctx.globalAlpha = 1;
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, mime, quality / 100));
  if (!blob || blob.type !== mime) throw new Error("encode");
  return { blob, canvas };
}

export default function AddWatermark() {
  const tr = useTr();
  const [files, setFiles] = useState<File[]>([]);
  const [s, setS] = useState<Settings>({ kind: "text", text: "© Your name", color: "#ffffff", sizePct: 6, opacity: 60, angle: 0, pos: "br", tile: false, margin: 3, font: "Arial, Helvetica, sans-serif" });
  const [logo, setLogo] = useState<ImageBitmap | null>(null);
  const [mime, setMime] = useState<Mime>("image/jpeg");
  const [quality, setQuality] = useState(92);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const preview = useRef<HTMLCanvasElement>(null);
  const token = useRef(0);

  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => setS((cur) => ({ ...cur, [k]: v }));

  function add(list: File[]) {
    setError("");
    setDone("");
    const ok = list.filter((f) => /^image\//.test(f.type) || /\.(jpe?g|png|webp|bmp)$/i.test(f.name));
    if (ok.length < list.length) setError(tr("Some files were skipped because they are not images."));
    setFiles((cur) => [...cur, ...ok].slice(0, MAX_FILES));
  }

  async function pickLogo(list: File[]) {
    try {
      logo?.close();
      setLogo(await createImageBitmap(list[0]));
      set("kind", "logo");
    } catch {
      setError(tr("This image could not be read."));
    }
  }

  // Live preview on the first image (shrunk for speed).
  useEffect(() => {
    const first = files[0];
    const c = preview.current;
    if (!first || !c) return;
    const my = ++token.current;
    (async () => {
      try {
        const { canvas } = await render(first, s, logo, "image/png", 90);
        if (my !== token.current) return;
        const scale = Math.min(1, 900 / canvas.width);
        c.width = Math.round(canvas.width * scale);
        c.height = Math.round(canvas.height * scale);
        c.getContext("2d")?.drawImage(canvas, 0, 0, c.width, c.height);
      } catch {
        if (my === token.current) setError(tr("One of the images is too large for a browser to edit. Reduce its size first."));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files, s, logo]);

  async function download() {
    if (files.length === 0) return;
    setBusy(true);
    setError("");
    setDone("");
    try {
      const out: { name: string; data: Uint8Array }[] = [];
      for (const f of files) {
        const { blob } = await render(f, s, logo, mime, quality);
        out.push({ name: `${fileBaseName(f.name)}-watermarked.${EXT[mime]}`, data: new Uint8Array(await blob.arrayBuffer()) });
      }
      if (out.length === 1) {
        downloadBlob(bytesToBlob(out[0].data, mime), out[0].name);
        setDone(tr("Done. Saved {0}.", formatBytes(out[0].data.length)));
      } else {
        const names = uniqueNames(out.map((o) => o.name));
        const zip = createZip(out.map((o, i) => ({ name: names[i], data: o.data })));
        downloadBlob(bytesToBlob(zip, "application/zip"), "watermarked-images.zip");
        setDone(tr("Done. {0} images saved in a ZIP file.", String(out.length)));
      }
    } catch {
      setError(tr("The watermark could not be added. One of the images may be too large, or your browser cannot save this format."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="image/*" onFiles={add} title={tr("Drop your photos here")} hint={tr("JPG, PNG or WebP. Add several to mark them all at once.")} buttonLabel={tr("Choose photos")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {files.length > 0 && (
        <div className="space-y-5">
          <p className="text-sm text-muted">
            {tr("{0} images", String(files.length))} ·{" "}
            <button type="button" className="underline" onClick={() => setFiles([])}>
              {tr("Clear all")}
            </button>
          </p>
          <div className="flex justify-center rounded-xl border border-line bg-surface-2 p-2">
            <canvas ref={preview} className="h-auto max-h-96 max-w-full" aria-label={tr("Preview of the first image")} />
          </div>

          <div className="seg" role="group" aria-label={tr("Type of watermark")}>
            <button type="button" aria-pressed={s.kind === "text"} onClick={() => set("kind", "text")}>
              {tr("Text")}
            </button>
            <button type="button" aria-pressed={s.kind === "logo"} onClick={() => set("kind", "logo")}>
              {tr("Logo")}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {s.kind === "text" ? (
              <>
                <div>
                  <label className="label" htmlFor="wm-text">
                    {tr("Text")}
                  </label>
                  <input id="wm-text" className="input" value={s.text} maxLength={80} onChange={(e) => set("text", e.target.value)} />
                </div>
                <div>
                  <label className="label" htmlFor="wm-color">
                    {tr("Colour")}
                  </label>
                  <input id="wm-color" type="color" value={s.color} onChange={(e) => set("color", e.target.value)} className="h-11 w-24 rounded-lg border border-line" />
                </div>
              </>
            ) : (
              <div className="sm:col-span-2">
                <FileDrop accept="image/png,image/jpeg,image/webp,image/svg+xml" multiple={false} onFiles={pickLogo} title={logo ? tr("Choose a different logo") : tr("Drop your logo here")} hint={tr("A PNG with a transparent background works best.")} buttonLabel={tr("Choose logo")} />
              </div>
            )}
            <div>
              <label className="label" htmlFor="wm-size">
                {tr("Size")}: {s.sizePct}%
              </label>
              <input id="wm-size" type="range" min={2} max={s.kind === "logo" ? 40 : 25} value={s.sizePct} onChange={(e) => set("sizePct", Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="label" htmlFor="wm-op">
                {tr("Opacity")}: {s.opacity}%
              </label>
              <input id="wm-op" type="range" min={5} max={100} value={s.opacity} onChange={(e) => set("opacity", Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="label" htmlFor="wm-angle">
                {tr("Rotation")}: {s.angle}°
              </label>
              <input id="wm-angle" type="range" min={-90} max={90} value={s.angle} onChange={(e) => set("angle", Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="label" htmlFor="wm-margin">
                {tr("Margin")}: {s.margin}%
              </label>
              <input id="wm-margin" type="range" min={0} max={15} value={s.margin} onChange={(e) => set("margin", Number(e.target.value))} className="w-full" />
            </div>
          </div>

          <div className="flex flex-wrap items-start gap-6">
            <div>
              <span className="label">{tr("Position")}</span>
              <div className="grid w-32 grid-cols-3 gap-1" role="group" aria-label={tr("Position")}>
                {POSITIONS.map((p) => (
                  <button key={p} type="button" aria-pressed={!s.tile && s.pos === p} disabled={s.tile} onClick={() => set("pos", p)} aria-label={p} className={`h-10 rounded-lg border text-lg ${!s.tile && s.pos === p ? "border-brand bg-brand-soft" : "border-line bg-surface"} disabled:opacity-40`}>
                    {ARROWS[p]}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input type="checkbox" checked={s.tile} onChange={(e) => set("tile", e.target.checked)} />
              {tr("Repeat across the whole image")}
            </label>
          </div>

          <div className="grid max-w-md grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="wm-format">
                {tr("Save as")}
              </label>
              <select id="wm-format" className="input" value={mime} onChange={(e) => setMime(e.target.value as Mime)}>
                <option value="image/jpeg">JPG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
            {mime !== "image/png" && (
              <div>
                <label className="label" htmlFor="wm-q">
                  {tr("Quality")}: {quality}%
                </label>
                <input id="wm-q" type="range" min={50} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full" />
              </div>
            )}
          </div>

          <button type="button" className="btn btn-primary" disabled={busy || (s.kind === "logo" && !logo) || (s.kind === "text" && s.text.trim() === "")} onClick={download}>
            {busy ? tr("Working…") : files.length > 1 ? tr("Download all (ZIP)") : tr("Download")}
          </button>
          {done && (
            <p className="text-sm font-medium text-brand" role="status">
              {done}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
