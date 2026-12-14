"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { downloadBlob, bytesToBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { MAX_VIDEO_MB, WARN_VIDEO_MB, loadFfmpeg, runFfmpeg, stopFfmpeg } from "@/lib/ffmpeg";
import { HEIGHTS, compressArgs, effectiveHeight, type CompressQuality, type TargetHeight } from "@/lib/video-args";

type Info = { width: number; height: number; duration: number };

function readInfo(file: File): Promise<{ info: Info; url: string }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement("video");
    v.preload = "metadata";
    v.muted = true;
    v.onloadedmetadata = () => resolve({ info: { width: v.videoWidth, height: v.videoHeight, duration: v.duration }, url });
    v.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("unreadable"));
    };
    v.src = url;
  });
}

export default function CompressVideo() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [info, setInfo] = useState<Info | null>(null);
  const [url, setUrl] = useState("");
  const [quality, setQuality] = useState<CompressQuality>("balanced");
  const [height, setHeight] = useState<TargetHeight>(720);
  const [removeAudio, setRemoveAudio] = useState(false);
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState("");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);

  useEffect(() => () => (url ? URL.revokeObjectURL(url) : undefined), [url]);
  useEffect(() => () => (result ? URL.revokeObjectURL(result.url) : undefined), [result]);
  useEffect(() => () => stopFfmpeg(), []);

  async function pick(list: File[]) {
    const f = list[0];
    setError("");
    setResult(null);
    if (!/^video\//.test(f.type) && !/\.(mp4|m4v|mov|webm|mkv)$/i.test(f.name)) return setError(tr("Please choose a video file (MP4, MOV or WebM)."));
    if (f.size > MAX_VIDEO_MB * 1048576) return setError(tr("This video is larger than {0} MB, which is too much for a browser. Cut it first with Trim Video.", String(MAX_VIDEO_MB)));
    try {
      const r = await readInfo(f);
      setFile(f);
      setInfo(r.info);
      setUrl(r.url);
    } catch {
      setError(tr("This video could not be read by your browser. Try an MP4 (H.264) file."));
    }
  }

  async function run() {
    if (!file || !info) return;
    setBusy(true);
    setError("");
    setResult(null);
    setProgress(0);
    try {
      setStage(tr("Loading the video engine (about 30 MB, only the first time)…"));
      await loadFfmpeg();
      setStage(tr("Compressing…"));
      const out = await runFfmpeg({
        input: file,
        outExt: "mp4",
        args: (i, o) => compressArgs(i, o, { quality, height, sourceHeight: info.height, removeAudio }),
        onProgress: setProgress,
      });
      const blob = bytesToBlob(out, "video/mp4");
      setResult({ blob, url: URL.createObjectURL(blob) });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      setError(msg === "cancelled" ? tr("Cancelled. No file was created.") : /^The video engine/.test(msg) ? msg : tr("The video could not be compressed. It may use a format this engine cannot read, or it may be too large for your device's memory."));
      stopFfmpeg();
    } finally {
      setBusy(false);
      setStage("");
    }
  }

  const target = info ? effectiveHeight(height, info.height) : null;
  const heavy = file ? file.size > WARN_VIDEO_MB * 1048576 : false;
  const saved = result && file ? Math.round((1 - result.blob.size / file.size) * 100) : 0;

  return (
    <div className="space-y-5">
      <FileDrop accept="video/*,.mp4,.m4v,.mov,.webm,.mkv" multiple={false} onFiles={pick} title={file ? tr("Choose a different video") : tr("Drop a video here")} hint={tr("MP4, MOV or WebM. Processed on your device.")} buttonLabel={tr("Choose video")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {file && info && (
        <div className="space-y-5">
          <p className="text-sm text-muted">
            {file.name} · {info.width} × {info.height} · {Math.round(info.duration)} s · {formatBytes(file.size)}
          </p>
          <video src={url} controls muted playsInline className="max-h-56 w-full rounded-lg border border-line bg-black" />
          {heavy && <p className="rounded-xl border border-line bg-surface-2 p-3 text-sm">{tr("This is a large video. It can take many minutes and needs a lot of memory. Keep this tab open and avoid other heavy tabs.")}</p>}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="cv-quality">
                {tr("Quality")}
              </label>
              <select id="cv-quality" className="input" value={quality} onChange={(e) => setQuality(e.target.value as CompressQuality)}>
                <option value="high">{tr("High quality (larger file)")}</option>
                <option value="balanced">{tr("Balanced (recommended)")}</option>
                <option value="small">{tr("Smallest file (lower quality)")}</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="cv-height">
                {tr("Resolution")}
              </label>
              <select id="cv-height" className="input" value={height ?? "orig"} onChange={(e) => setHeight(e.target.value === "orig" ? null : (Number(e.target.value) as TargetHeight))}>
                {HEIGHTS.map((h) => (
                  <option key={h ?? "orig"} value={h ?? "orig"}>
                    {h === null ? tr("Keep the original") : `${h}p`}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-muted">{target ? tr("Will be reduced to {0} p tall.", String(target)) : tr("The resolution will not change.")}</p>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={removeAudio} onChange={(e) => setRemoveAudio(e.target.checked)} />
            {tr("Remove the sound")}
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" disabled={busy} onClick={run}>
              {busy ? tr("Working…") : tr("Compress video")}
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
              <p className="font-semibold">
                {formatBytes(file.size)} → {formatBytes(result.blob.size)}
                {saved > 0 ? ` (−${saved}%)` : ""}
              </p>
              {saved <= 0 && <p className="text-sm text-muted">{tr("The new file is not smaller. This video was already well compressed. Try a lower resolution or the smallest-file quality.")}</p>}
              <video src={result.url} controls playsInline className="max-h-56 w-full rounded-lg border border-line bg-black" />
              <button type="button" className="btn btn-primary" onClick={() => downloadBlob(result.blob, `${fileBaseName(file.name)}-compressed.mp4`)}>
                {tr("Download MP4")}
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
