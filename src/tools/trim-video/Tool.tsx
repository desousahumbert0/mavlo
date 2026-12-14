"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { downloadBlob, bytesToBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { MAX_VIDEO_MB, loadFfmpeg, runFfmpeg, stopFfmpeg } from "@/lib/ffmpeg";
import { trimArgs, trimOutputExt, type TrimMode } from "@/lib/video-args";
import { formatTime, parseTime } from "@/lib/wav";

export default function TrimVideo() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [duration, setDuration] = useState(0);
  const [start, setStart] = useState("0:00");
  const [end, setEnd] = useState("0:10");
  const [mode, setMode] = useState<TrimMode>("fast");
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState("");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ blob: Blob; url: string; ext: string } | null>(null);
  const preview = useRef<HTMLVideoElement>(null);

  useEffect(() => () => (url ? URL.revokeObjectURL(url) : undefined), [url]);
  useEffect(() => () => (result ? URL.revokeObjectURL(result.url) : undefined), [result]);
  useEffect(() => () => stopFfmpeg(), []);

  function pick(list: File[]) {
    const f = list[0];
    setError("");
    setResult(null);
    if (!/^video\//.test(f.type) && !/\.(mp4|m4v|mov|webm|mkv)$/i.test(f.name)) return setError(tr("Please choose a video file (MP4, MOV or WebM)."));
    if (f.size > MAX_VIDEO_MB * 1048576) return setError(tr("This video is larger than {0} MB, which is too much for a browser.", String(MAX_VIDEO_MB)));
    const u = URL.createObjectURL(f);
    const v = document.createElement("video");
    v.preload = "metadata";
    v.onloadedmetadata = () => {
      setFile(f);
      setUrl(u);
      setDuration(v.duration);
      setStart("0:00");
      setEnd(formatTime(Math.min(10, Math.floor(v.duration * 10) / 10)));
    };
    v.onerror = () => {
      URL.revokeObjectURL(u);
      setError(tr("This video could not be read by your browser. Try an MP4 (H.264) file."));
    };
    v.src = u;
  }

  const s = parseTime(start);
  const e = parseTime(end);
  const valid = file !== null && s !== null && e !== null && s >= 0 && e > s && e <= duration + 0.05;
  const take = (set: (v: string) => void) => () => preview.current && set(formatTime(Math.round(preview.current.currentTime * 10) / 10));

  async function run() {
    if (!file || !valid || s === null || e === null) return;
    setBusy(true);
    setError("");
    setResult(null);
    setProgress(0);
    const ext = trimOutputExt(file.name, mode);
    try {
      setStage(tr("Loading the video engine (about 30 MB, only the first time)…"));
      await loadFfmpeg();
      setStage(mode === "fast" ? tr("Cutting…") : tr("Cutting and re-encoding…"));
      const out = await runFfmpeg({ input: file, outExt: ext, args: (i, o) => trimArgs(i, o, s, Math.min(e, duration), mode), onProgress: setProgress });
      const blob = bytesToBlob(out, ext === "webm" ? "video/webm" : ext === "mov" ? "video/quicktime" : "video/mp4");
      setResult({ blob, url: URL.createObjectURL(blob), ext });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      setError(msg === "cancelled" ? tr("Cancelled. No file was created.") : /^The video engine/.test(msg) ? msg : tr("The video could not be cut. Try the exact mode, or a different file."));
      stopFfmpeg();
    } finally {
      setBusy(false);
      setStage("");
    }
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="video/*,.mp4,.m4v,.mov,.webm,.mkv" multiple={false} onFiles={pick} title={file ? tr("Choose a different video") : tr("Drop a video here")} hint={tr("MP4, MOV or WebM. Processed on your device.")} buttonLabel={tr("Choose video")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {file && (
        <div className="space-y-5">
          <p className="text-sm text-muted">
            {file.name} · {formatTime(duration)} · {formatBytes(file.size)}
          </p>
          <video ref={preview} src={url} controls playsInline className="max-h-72 w-full rounded-lg border border-line bg-black" />
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="tv-start">
                {tr("Start (m:ss)")}
              </label>
              <div className="flex gap-2">
                <input id="tv-start" className="input" value={start} onChange={(ev) => setStart(ev.target.value)} />
                <button type="button" className="btn btn-sm" onClick={take(setStart)}>
                  {tr("Use current")}
                </button>
              </div>
            </div>
            <div>
              <label className="label" htmlFor="tv-end">
                {tr("End (m:ss)")}
              </label>
              <div className="flex gap-2">
                <input id="tv-end" className="input" value={end} onChange={(ev) => setEnd(ev.target.value)} />
                <button type="button" className="btn btn-sm" onClick={take(setEnd)}>
                  {tr("Use current")}
                </button>
              </div>
            </div>
          </div>
          {!valid && <p className="text-sm text-muted">{tr("The end must be after the start and inside the video.")}</p>}
          {valid && s !== null && e !== null && <p className="text-sm text-muted">{tr("Clip length: {0}", formatTime(Math.min(e, duration) - s))}</p>}
          <fieldset className="space-y-2">
            <legend className="label">{tr("Cutting method")}</legend>
            <label className="flex items-start gap-2 text-sm">
              <input type="radio" name="tv-mode" checked={mode === "fast"} onChange={() => setMode("fast")} className="mt-1" />
              <span>
                <strong>{tr("Fast, no quality loss")}</strong> — {tr("keeps the original quality and takes seconds. The start snaps to the nearest earlier keyframe, so it can begin a moment before the time you set.")}
              </span>
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input type="radio" name="tv-mode" checked={mode === "exact"} onChange={() => setMode("exact")} className="mt-1" />
              <span>
                <strong>{tr("Exact to the frame")}</strong> — {tr("re-encodes the clip, so it is precise but slower and the quality is very slightly reduced.")}
              </span>
            </label>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" disabled={busy || !valid} onClick={run}>
              {busy ? tr("Working…") : tr("Trim video")}
            </button>
            {busy && (
              <button type="button" className="btn" onClick={() => stopFfmpeg()}>
                {tr("Cancel")}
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
            <div className="space-y-3 rounded-2xl border border-line bg-surface-2 p-4" aria-live="polite">
              <p className="font-semibold">{formatBytes(result.blob.size)}</p>
              <video src={result.url} controls playsInline className="max-h-56 w-full rounded-lg border border-line bg-black" />
              <button type="button" className="btn btn-primary" onClick={() => downloadBlob(result.blob, `${fileBaseName(file.name)}-trimmed.${result.ext}`)}>
                {tr("Download clip")}
              </button>
            </div>
          )}
        </div>
      )}
      <p className="text-xs text-muted">
        {tr("Powered by ffmpeg.wasm (GPL-2.0-or-later). Source code:")}{" "}
        <a className="underline" href="https://github.com/ffmpegwasm/ffmpeg.wasm" rel="noopener noreferrer" target="_blank">
          github.com/ffmpegwasm/ffmpeg.wasm
        </a>
      </p>
    </div>
  );
}
