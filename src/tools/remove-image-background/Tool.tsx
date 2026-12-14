"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { downloadBlob } from "@/lib/download";
import { fileBaseName } from "@/lib/format";
import { MAX_CANVAS_PIXELS } from "@/lib/image";
import { applyMask, flattenOn, maskFromImageData, refineMask } from "@/lib/matte";
import { loadSegmenter, segment } from "@/lib/selfie";

const MAX_SIDE = 3000;
type Bg = "transparent" | "white" | "color";

export default function RemoveBackground() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const [softness, setSoftness] = useState(40);
  const [bg, setBg] = useState<Bg>("transparent");
  const [color, setColor] = useState("#2563eb");
  const [ready, setReady] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const photo = useRef<HTMLCanvasElement | null>(null);
  const rawMask = useRef<Uint8ClampedArray | null>(null);
  const size = useRef({ w: 0, h: 0 });

  useEffect(() => () => (previewUrl ? URL.revokeObjectURL(previewUrl) : undefined), [previewUrl]);

  /** Builds the final picture from the photo and the stored mask using the current softness and background. */
  function compose(): HTMLCanvasElement | null {
    const src = photo.current;
    const mask = rawMask.current;
    if (!src || !mask) return null;
    const { w, h } = size.current;
    const out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    const ctx = out.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(src, 0, 0);
    const img = ctx.getImageData(0, 0, w, h);
    const m = new Uint8ClampedArray(mask);
    // softness 0 = hard edge, 100 = wide soft edge
    const spread = 0.05 + (softness / 100) * 0.3;
    refineMask(m, 0.5 - spread, 0.5 + spread);
    applyMask(img.data, m);
    if (bg === "white") flattenOn(img.data, 255, 255, 255);
    else if (bg === "color") {
      const n = parseInt(color.slice(1), 16);
      flattenOn(img.data, (n >> 16) & 255, (n >> 8) & 255, n & 255);
    }
    ctx.putImageData(img, 0, 0);
    return out;
  }

  async function refresh() {
    const out = compose();
    if (!out) return;
    const blob = await new Promise<Blob | null>((r) => out.toBlob(r, "image/png"));
    if (blob) setPreviewUrl(URL.createObjectURL(blob));
  }
  useEffect(() => {
    if (ready) void refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, softness, bg, color]);

  async function pick(list: File[]) {
    const f = list[0];
    setError("");
    setReady(false);
    setPreviewUrl("");
    if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|bmp)$/i.test(f.name)) return setError(tr("Please choose an image file (JPG, PNG or WebP)."));
    setFile(f);
    setBusy(true);
    try {
      setStage(tr("Opening the picture…"));
      const bm = await createImageBitmap(f, { imageOrientation: "from-image" });
      if (bm.width * bm.height > MAX_CANVAS_PIXELS) {
        bm.close();
        throw new Error(tr("This image is too large for a browser to edit. Reduce its size first."));
      }
      const scale = Math.min(1, MAX_SIDE / Math.max(bm.width, bm.height));
      const w = Math.max(1, Math.round(bm.width * scale));
      const h = Math.max(1, Math.round(bm.height * scale));
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      c.getContext("2d")?.drawImage(bm, 0, 0, w, h);
      bm.close();
      photo.current = c;
      size.current = { w, h };
      setStage(tr("Loading the cut-out engine (only the first time)…"));
      await loadSegmenter();
      setStage(tr("Finding the person…"));
      const mask = await segment(c);
      const data = mask.getContext("2d", { willReadFrequently: true })?.getImageData(0, 0, w, h);
      if (!data) throw new Error(tr("Your browser could not read the result."));
      const m = maskFromImageData(data.data);
      let covered = 0;
      for (let i = 3; i < m.length; i += 4) if (m[i] > 128) covered++;
      rawMask.current = m;
      if (covered / (w * h) < 0.01) setError(tr("No person was found in this picture, so almost everything was removed. This tool works best on photos of people, facing the camera."));
      setReady(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : tr("The background could not be removed."));
    } finally {
      setBusy(false);
      setStage("");
    }
  }

  async function download() {
    const out = compose();
    if (!out || !file) return;
    const blob = await new Promise<Blob | null>((r) => out.toBlob(r, "image/png"));
    if (blob) downloadBlob(blob, `${fileBaseName(file.name)}-no-background.png`);
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" multiple={false} onFiles={pick} title={file ? tr("Choose a different photo") : tr("Drop a photo of a person here")} hint={tr("JPG, PNG or WebP. It never leaves your device.")} buttonLabel={tr("Choose photo")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {busy && (
        <p className="text-sm text-muted" role="status" aria-live="polite">
          {stage}
        </p>
      )}
      {ready && previewUrl && (
        <div className="space-y-4">
          <div className="flex justify-center rounded-xl border border-line p-2" style={{ backgroundImage: "linear-gradient(45deg,#cbd5e1 25%,transparent 25%,transparent 75%,#cbd5e1 75%),linear-gradient(45deg,#cbd5e1 25%,#f8fafc 25%,#f8fafc 75%,#cbd5e1 75%)", backgroundSize: "20px 20px", backgroundPosition: "0 0,10px 10px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={previewUrl} alt={tr("Photo with the background removed")} className="max-h-96 max-w-full" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="rb-soft">
                {tr("Edge softness")}: {softness}%
              </label>
              <input id="rb-soft" type="range" min={0} max={100} value={softness} onChange={(e) => setSoftness(Number(e.target.value))} className="w-full" />
              <p className="text-xs text-muted">{tr("Lower for a sharper edge, higher for a softer one. Hair usually looks better with more softness.")}</p>
            </div>
            <div>
              <span className="label">{tr("Background")}</span>
              <div className="seg" role="group" aria-label={tr("Background")}>
                <button type="button" aria-pressed={bg === "transparent"} onClick={() => setBg("transparent")}>
                  {tr("Transparent")}
                </button>
                <button type="button" aria-pressed={bg === "white"} onClick={() => setBg("white")}>
                  {tr("White")}
                </button>
                <button type="button" aria-pressed={bg === "color"} onClick={() => setBg("color")}>
                  {tr("Colour")}
                </button>
              </div>
              {bg === "color" && <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="mt-2 h-10 w-20 rounded-lg border border-line" aria-label={tr("Background colour")} />}
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={download}>
            {tr("Download PNG")}
          </button>
        </div>
      )}
      <p className="text-sm text-muted">{tr("This tool finds people in photos. It does not cut out objects, products or animals. Hair and fine edges are approximate, so check the result.")}</p>
    </div>
  );
}
