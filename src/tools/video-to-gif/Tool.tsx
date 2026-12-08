"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { encodeGif } from "@/lib/gif";
import { MAX_FRAMES, MAX_MEMORY_MB, captureFrames, frameMemoryMB, loadVideo, outputHeight, plannedFrames, type VideoInfo } from "@/lib/video-gif";

const WIDTHS = [160, 240, 320, 480, 640];
const FPS = [5, 8, 10, 12, 15];

export default function VideoToGif() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [info, setInfo] = useState<VideoInfo | null>(null);
  const [start, setStart] = useState("0");
  const [end, setEnd] = useState("3");
  const [width, setWidth] = useState(320);
  const [fps, setFps] = useState(10);
  const [dither, setDither] = useState(false);
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState("");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ blob: Blob; url: string; frames: number } | null>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const cancelled = useRef(false);
  const holder = useRef<HTMLVideoElement | null>(null);

  useEffect(() => () => (url ? URL.revokeObjectURL(url) : undefined), [url]);
  useEffect(() => () => (result ? URL.revokeObjectURL(result.url) : undefined), [result]);

  async function pick(list: File[]) {
    const f = list[0];
    setError("");
    setResult(null);
    setInfo(null);
    if (!/^video\//.test(f.type) && !/\.(mp4|m4v|webm|mov)$/i.test(f.name)) return setError(tr("Please choose a video file (MP4 or WebM)."));
    try {
      const loaded = await loadVideo(f);
      holder.current = loaded.video;
      setFile(f);
      setUrl(loaded.url);
      setInfo(loaded.info);
      setStart("0");
      setEnd(String(Math.min(3, Math.floor(loaded.info.duration * 10) / 10)));
      setWidth(Math.min(320, loaded.info.width));
    } catch (e) {
      setError(e instanceof Error ? e.message : tr("This video could not be read."));
    }
  }

  const s = Number(start);
  const e = Number(end);
  const valid = info !== null && Number.isFinite(s) && Number.isFinite(e) && s >= 0 && e > s && e <= info.duration + 0.01;
  const frames = valid ? plannedFrames(s, e, fps) : 0;
  const height = info ? outputHeight(info, width) : 0;
  const memory = frameMemoryMB(width, height, frames);
  const tooBig = frames > MAX_FRAMES || memory > MAX_MEMORY_MB;

  async function run() {
    if (!info || !holder.current || !valid || tooBig) return;
    cancelled.current = false;
    setBusy(true);
    setError("");
    setResult(null);
    setProgress(0);
    try {
      setStage(tr("Reading frames from the video…"));
      const cap = await captureFrames(holder.current, { start: s, end: e, fps, width, onProgress: (d, t) => setProgress((d / t) * 0.5), shouldCancel: () => cancelled.current });
      setStage(tr("Building the GIF…"));
      const gif = await encodeGif(cap.frames, cap.width, cap.height, { delayMs: 1000 / fps, dither, onProgress: (d, t) => setProgress(0.5 + (d / t) * 0.5), shouldCancel: () => cancelled.current });
      const blob = new Blob([gif as BlobPart], { type: "image/gif" });
      setResult({ blob, url: URL.createObjectURL(blob), frames: cap.frames.length });
    } catch (err) {
      setError(err instanceof Error && err.message === "cancelled" ? tr("Cancelled. No file was created.") : err instanceof Error ? err.message : tr("The GIF could not be created."));
    } finally {
      setBusy(false);
      setStage("");
    }
  }

  const fromPreview = (set: (v: string) => void) => () => preview.current && set(String(Math.round(preview.current.currentTime * 100) / 100));

  return (
    <div className="space-y-5">
      <FileDrop accept="video/mp4,video/webm,.mp4,.m4v,.webm,.mov" multiple={false} onFiles={pick} title={file ? tr("Choose a different video") : tr("Drop a video here")} hint={tr("MP4 or WebM. Processed on your device.")} buttonLabel={tr("Choose video")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {file && info && (
        <div className="space-y-4">
          <p className="text-sm text-muted">
            {file.name} · {info.width} × {info.height} · {info.duration.toFixed(1)} s · {formatBytes(file.size)}
          </p>
          <video ref={preview} src={url} controls muted playsInline className="max-h-64 w-full rounded-lg border border-line bg-black" />
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="vg-start">
                {tr("Start (seconds)")}
              </label>
              <div className="flex gap-2">
                <input id="vg-start" className="input" inputMode="decimal" value={start} onChange={(ev) => setStart(ev.target.value)} />
                <button type="button" className="btn btn-sm" onClick={fromPreview(setStart)}>
                  {tr("Use current")}
                </button>
              </div>
            </div>
            <div>
              <label className="label" htmlFor="vg-end">
                {tr("End (seconds)")}
              </label>
              <div className="flex gap-2">
                <input id="vg-end" className="input" inputMode="decimal" value={end} onChange={(ev) => setEnd(ev.target.value)} />
                <button type="button" className="btn btn-sm" onClick={fromPreview(setEnd)}>
                  {tr("Use current")}
                </button>
              </div>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="vg-width">
                {tr("Width")}
              </label>
              <select id="vg-width" className="input" value={width} onChange={(ev) => setWidth(Number(ev.target.value))}>
                {WIDTHS.filter((w) => w <= info.width || w === WIDTHS[0]).map((w) => (
                  <option key={w} value={w}>
                    {w} px
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="vg-fps">
                {tr("Frames per second")}
              </label>
              <select id="vg-fps" className="input" value={fps} onChange={(ev) => setFps(Number(ev.target.value))}>
                {FPS.map((f) => (
                  <option key={f} value={f}>
                    {f} fps
                  </option>
                ))}
              </select>
            </div>
            <label className="flex min-h-[44px] items-center gap-2 self-end text-sm">
              <input type="checkbox" className="h-4 w-4 accent-[rgb(var(--brand))]" checked={dither} onChange={(ev) => setDither(ev.target.checked)} />
              {tr("Better colours (dithering, larger file)")}
            </label>
          </div>
          {!valid && <p className="alert-error">{tr("Enter a start and an end in seconds, with the end after the start and within the video (")}{info.duration.toFixed(1)} s).</p>}
          {valid && (
            <p className="text-sm text-muted">
              {frames} {tr("frames at")} {width} × {height} {tr("px · about")} {Math.round(memory)} {tr("MB of memory while working.")}
              {frames > 150 && !tooBig ? tr(" This is a long clip: it will take a while and the GIF may be large.") : ""}
            </p>
          )}
          {valid && tooBig && (
            <p className="alert-error" role="alert">
              {tr("This is too much for a browser to handle safely (limit:")} {MAX_FRAMES} {tr("frames and about")} {MAX_MEMORY_MB} {tr("MB). Shorten the clip, lower the frame rate or choose a smaller width.")}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" disabled={busy || !valid || tooBig} onClick={run}>
              {busy ? tr("Working…") : tr("Create GIF")}
            </button>
            {busy && (
              <button type="button" className="btn" onClick={() => (cancelled.current = true)}>
                {tr("Cancel")}
              </button>
            )}
          </div>
          {busy && (
            <div aria-live="polite">
              <p className="text-sm text-muted">{stage}</p>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={tr("Progress")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
                <div className="h-full bg-brand" style={{ width: `${Math.round(progress * 100)}%` }} />
              </div>
            </div>
          )}
        </div>
      )}
      {result && (
        <div className="space-y-3 rounded-xl border border-brand/40 bg-brand/5 p-4" aria-live="polite">
          <p>
            <span className="font-semibold">{tr("Done.")}</span> {result.frames} {tr("frames ·")} {formatBytes(result.blob.size)}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={result.url} alt={tr("The animated GIF you made")} className="max-h-64 max-w-full rounded-lg border border-line" />
          <button type="button" className="btn btn-primary" onClick={() => downloadBlob(result.blob, `${fileBaseName(file?.name ?? "video")}.gif`)}>
            {tr("Download GIF")}
          </button>
        </div>
      )}
    </div>
  );
}
