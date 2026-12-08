"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useMemo, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { MAX_AUDIO_BYTES, decodeAudioFile, playChannels, type DecodedAudio } from "@/lib/audio-decode";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { encodeMp3 } from "@/lib/mp3";
import { applyFades, encodeWav, formatTime, parseTime, sliceChannels, waveformPeaks } from "@/lib/wav";

const MIN_LEN = 0.05;

function cssRgb(name: string): string {
  return `rgb(${getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace(/\s+/g, ",")})`;
}

export default function AudioTrimmer() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [audio, setAudio] = useState<DecodedAudio | null>(null);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(0);
  const [startText, setStartText] = useState("0:00.00");
  const [endText, setEndText] = useState("0:00.00");
  const [fadeIn, setFadeIn] = useState(0);
  const [fadeOut, setFadeOut] = useState(0);
  const [format, setFormat] = useState<"wav" | "mp3">("wav");
  const [kbps, setKbps] = useState(192);
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ blob: Blob; name: string; url: string } | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stop = useRef<(() => void) | null>(null);

  const peaks = useMemo(() => (audio ? waveformPeaks(audio.channels[0], 800) : null), [audio]);

  useEffect(() => () => (result ? URL.revokeObjectURL(result.url) : undefined), [result]);
  useEffect(() => () => stop.current?.(), []);

  useEffect(() => {
    const c = canvas.current;
    if (!c || !peaks || !audio) return;
    const w = c.width;
    const h = c.height;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    const x0 = (start / audio.duration) * w;
    const x1 = (end / audio.duration) * w;
    ctx.fillStyle = cssRgb("--line");
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = cssRgb("--surface");
    ctx.fillRect(x0, 0, Math.max(1, x1 - x0), h);
    const bar = w / peaks.length;
    for (let i = 0; i < peaks.length; i++) {
      const x = i * bar;
      const inside = x + bar > x0 && x < x1;
      ctx.fillStyle = inside ? cssRgb("--brand") : cssRgb("--muted");
      const ph = Math.max(1, peaks[i] * h * 0.9);
      ctx.fillRect(x, (h - ph) / 2, Math.max(1, bar - 0.5), ph);
    }
  }, [peaks, audio, start, end]);

  async function pick(list: File[]) {
    const f = list[0];
    setError("");
    setResult(null);
    stop.current?.();
    if (f.size > MAX_AUDIO_BYTES) return setError(tr("This file is {0}. Files up to {1} can be opened here.", formatBytes(f.size), formatBytes(MAX_AUDIO_BYTES)));
    setLoading(true);
    try {
      const a = await decodeAudioFile(f);
      setFile(f);
      setAudio(a);
      setStart(0);
      setEnd(a.duration);
      setStartText(formatTime(0));
      setEndText(formatTime(a.duration));
      setFadeIn(0);
      setFadeOut(0);
    } catch (e) {
      setAudio(null);
      setFile(null);
      setError(e instanceof Error ? e.message : tr("This file could not be read."));
    } finally {
      setLoading(false);
    }
  }

  const setS = (v: number) => {
    if (!audio) return;
    const s = Math.max(0, Math.min(v, end - MIN_LEN));
    setStart(s);
    setStartText(formatTime(s));
    setResult(null);
  };
  const setE = (v: number) => {
    if (!audio) return;
    const e = Math.min(audio.duration, Math.max(v, start + MIN_LEN));
    setEnd(e);
    setEndText(formatTime(e));
    setResult(null);
  };

  function cut(): Float32Array[] | null {
    if (!audio) return null;
    const part = sliceChannels(audio.channels, audio.sampleRate, start, end);
    applyFades(part, audio.sampleRate, Math.min(fadeIn, end - start), Math.min(fadeOut, end - start));
    return part;
  }

  function play() {
    const part = cut();
    if (!audio || !part) return;
    stop.current?.();
    setPlaying(true);
    stop.current = playChannels(part, audio.sampleRate, () => setPlaying(false));
  }

  async function exportFile() {
    const part = cut();
    if (!audio || !part || !file) return;
    setExporting(true);
    setError("");
    try {
      const name = `${fileBaseName(file.name)}-trimmed.${format}`;
      const blob = format === "wav" ? bytesToBlob(encodeWav(part, audio.sampleRate), "audio/wav") : await encodeMp3(part, audio.sampleRate, kbps);
      setResult({ blob, name, url: URL.createObjectURL(blob) });
    } catch (e) {
      setError(format === "mp3" ? tr("The MP3 encoder could not be loaded or failed. Export as WAV instead, or check your connection and try again.") : e instanceof Error ? e.message : tr("The file could not be exported."));
    } finally {
      setExporting(false);
    }
  }

  const length = Math.max(0, end - start);

  return (
    <div className="space-y-5">
      <FileDrop accept="audio/*,video/mp4,video/webm,.mp3,.wav,.ogg,.oga,.m4a,.aac,.flac,.opus,.webm,.mp4" multiple={false} onFiles={pick} title={file ? tr("Choose a different file") : tr("Drop an audio file here")} hint={tr("MP3, WAV, OGG, M4A and more, depending on your browser.")} buttonLabel={tr("Choose audio")} />
      {loading && <p className="text-muted">{tr("Reading the audio…")}</p>}
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}

      {audio && file && (
        <div className="space-y-4">
          <p className="text-sm text-muted">
            {file.name} · {formatTime(audio.duration)} · {audio.sampleRate / 1000} {tr("kHz ·")} {audio.channels.length === 1 ? "mono" : `${audio.channels.length} channels`} · {formatBytes(file.size)}
          </p>
          <canvas ref={canvas} width={800} height={120} role="img" aria-label={tr("Waveform of the audio with the selected part highlighted")} className="h-28 w-full rounded-lg border border-line" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="at-start">
                {tr("Start:")} {formatTime(start)}
              </label>
              <input id="at-start" type="range" min={0} max={audio.duration} step={0.01} value={start} onChange={(e) => setS(Number(e.target.value))} className="w-full accent-[rgb(var(--brand))]" />
              <input
                aria-label={tr("Start time")}
                className="input mt-2"
                value={startText}
                onChange={(e) => setStartText(e.target.value)}
                onBlur={() => {
                  const t = parseTime(startText);
                  if (t === null) setStartText(formatTime(start));
                  else setS(t);
                }}
              />
            </div>
            <div>
              <label className="label" htmlFor="at-end">
                {tr("End:")} {formatTime(end)}
              </label>
              <input id="at-end" type="range" min={0} max={audio.duration} step={0.01} value={end} onChange={(e) => setE(Number(e.target.value))} className="w-full accent-[rgb(var(--brand))]" />
              <input
                aria-label={tr("End time")}
                className="input mt-2"
                value={endText}
                onChange={(e) => setEndText(e.target.value)}
                onBlur={() => {
                  const t = parseTime(endText);
                  if (t === null) setEndText(formatTime(end));
                  else setE(t);
                }}
              />
            </div>
          </div>
          <p className="text-sm">
            {tr("Selection:")} <span className="font-semibold">{formatTime(length)}</span>
          </p>
          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="label" htmlFor="at-fi">
                {tr("Fade in")}
              </label>
              <select id="at-fi" className="input" value={fadeIn} onChange={(e) => setFadeIn(Number(e.target.value))}>
                {[0, 0.5, 1, 2, 3].map((v) => (
                  <option key={v} value={v}>
                    {v === 0 ? tr("None") : `${v} s`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="at-fo">
                {tr("Fade out")}
              </label>
              <select id="at-fo" className="input" value={fadeOut} onChange={(e) => setFadeOut(Number(e.target.value))}>
                {[0, 0.5, 1, 2, 3].map((v) => (
                  <option key={v} value={v}>
                    {v === 0 ? tr("None") : `${v} s`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <span className="label">{tr("Export as")}</span>
              <div className="seg" role="group" aria-label={tr("Export format")}>
                <button type="button" aria-pressed={format === "wav"} onClick={() => setFormat("wav")}>
                  {tr("WAV")}
                </button>
                <button type="button" aria-pressed={format === "mp3"} onClick={() => setFormat("mp3")}>
                  MP3
                </button>
              </div>
            </div>
            <div>
              <label className="label" htmlFor="at-kbps">
                {tr("MP3 quality")}
              </label>
              <select id="at-kbps" className="input" value={kbps} disabled={format !== "mp3"} onChange={(e) => setKbps(Number(e.target.value))}>
                {[96, 128, 192, 256, 320].map((b) => (
                  <option key={b} value={b}>
                    {b} kbps
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {playing ? (
              <button type="button" className="btn" onClick={() => stop.current?.()}>
                {tr("Stop")}
              </button>
            ) : (
              <button type="button" className="btn" onClick={play}>
                {tr("Play selection")}
              </button>
            )}
            <button type="button" className="btn btn-primary" disabled={exporting} onClick={exportFile}>
              {exporting ? tr("Exporting…") : `Export ${format.toUpperCase()}`}
            </button>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-3 rounded-xl border border-brand/40 bg-brand/5 p-4" aria-live="polite">
          <p>
            <span className="font-semibold">{tr("Done.")}</span> {result.name} · {formatBytes(result.blob.size)}
          </p>
          <audio controls src={result.url} className="w-full" />
          <button type="button" className="btn btn-primary" onClick={() => downloadBlob(result.blob, result.name)}>
            {tr("Download")} {result.name}
          </button>
        </div>
      )}
    </div>
  );
}
