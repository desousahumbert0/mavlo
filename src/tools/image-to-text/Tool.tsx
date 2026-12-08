"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import CopyButton from "@/components/ui/CopyButton";
import FileDrop from "@/components/ui/FileDrop";
import { downloadBlob } from "@/lib/download";
import { fileBaseName, formatNumber } from "@/lib/format";

const LANGS = [
  { id: "eng", label: "English" },
  { id: "spa", label: "Spanish" },
  { id: "fra", label: "French" },
  { id: "deu", label: "German" },
  { id: "por", label: "Portuguese" },
  { id: "ita", label: "Italian" },
];

const STATUS: Record<string, string> = {
  "loading tesseract core": "Loading the OCR engine…",
  "initializing tesseract": "Starting the engine…",
  "initialized tesseract": "Starting the engine…",
  "loading language traineddata": "Downloading language data…",
  "loaded language traineddata": "Language data ready…",
  "initializing api": "Preparing…",
  "initialized api": "Preparing…",
  "recognizing text": "Reading the text…",
};

type Worker = { recognize(image: File): Promise<{ data: { text: string; confidence: number } }>; terminate(): Promise<unknown> };

export default function ImageToText() {
  const tr = useTr();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [lang, setLang] = useState("eng");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState("");
  const [confidence, setConfidence] = useState<number | null>(null);
  const [error, setError] = useState("");
  const worker = useRef<Worker | null>(null);
  const cancelled = useRef(false);

  useEffect(() => () => (preview ? URL.revokeObjectURL(preview) : undefined), [preview]);
  useEffect(() => () => void worker.current?.terminate(), []);

  function pick(list: File[]) {
    const f = list[0];
    setError("");
    setText("");
    setConfidence(null);
    if (!/^image\//.test(f.type)) return setError(tr("Please choose an image file (JPG, PNG or WebP)."));
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function run() {
    if (!file) return;
    cancelled.current = false;
    setBusy(true);
    setError("");
    setText("");
    setConfidence(null);
    setProgress(0);
    setStatus(tr("Loading the OCR engine…"));
    try {
      const { createWorker } = await import("tesseract.js");
      const w = (await createWorker(lang, 1, {
        logger: (m: { status: string; progress: number }) => {
          setStatus(STATUS[m.status] ?? m.status);
          if (m.status === "recognizing text") setProgress(m.progress);
        },
      })) as unknown as Worker;
      worker.current = w;
      if (cancelled.current) {
        await w.terminate();
        return;
      }
      const { data } = await w.recognize(file);
      await w.terminate();
      worker.current = null;
      setText(data.text.trim());
      setConfidence(data.confidence);
      if (data.text.trim() === "") setError(tr("No text was found in this image. Try a sharper, larger or straighter picture, and check the language."));
    } catch {
      if (!cancelled.current) setError(tr("The text could not be read. The OCR engine may not have downloaded (check your connection) or the image may be too large for this device."));
    } finally {
      setBusy(false);
      setStatus("");
    }
  }

  function cancel() {
    cancelled.current = true;
    void worker.current?.terminate();
    worker.current = null;
    setBusy(false);
    setStatus("");
  }

  return (
    <div className="space-y-5">
      <div className="max-w-xs">
        <label className="label" htmlFor="ocr-lang">
          {tr("Language of the text")}
        </label>
        <select id="ocr-lang" className="input" value={lang} disabled={busy} onChange={(e) => setLang(e.target.value)}>
          {LANGS.map((l) => (
            <option key={l.id} value={l.id}>
              {tr(l.label)}
            </option>
          ))}
        </select>
      </div>
      <FileDrop accept="image/jpeg,image/png,image/webp" multiple={false} onFiles={pick} title={file ? tr("Choose a different image") : tr("Drop an image with text")} hint={tr("JPG, PNG or WebP. Read on your device.")} buttonLabel={tr("Choose image")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {file && (
        <div className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt={tr("The image you chose")} className="max-h-56 max-w-full rounded-lg border border-line bg-white object-contain" />
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" disabled={busy} onClick={run}>
              {busy ? tr("Working…") : tr("Extract text")}
            </button>
            {busy && (
              <button type="button" className="btn" onClick={cancel}>
                {tr("Cancel")}
              </button>
            )}
          </div>
          {busy && (
            <div aria-live="polite">
              <p className="text-sm text-muted">{tr(status)}</p>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={tr("Recognition progress")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
                <div className="h-full bg-brand" style={{ width: `${Math.max(3, Math.round(progress * 100))}%` }} />
              </div>
              <p className="mt-1 text-xs text-muted">{tr("The first run downloads the engine and language data, which can take a moment.")}</p>
            </div>
          )}
        </div>
      )}
      {text && (
        <div className="space-y-2" aria-live="polite">
          <label className="label" htmlFor="ocr-text">
            {tr("Recognised text (you can edit it)")}
          </label>
          <textarea id="ocr-text" className="input min-h-[200px] resize-y leading-7" value={text} onChange={(e) => setText(e.target.value)} />
          <p className="text-xs text-muted">
            {tr("The recognition may contain errors, so check the text before you rely on it.")}
            {confidence !== null ? tr(" Engine confidence: {0}%.", formatNumber(Math.round(confidence))) : ""}
          </p>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={text} label={tr("Copy text")} />
            <button type="button" className="btn btn-sm" onClick={() => downloadBlob(new Blob([text], { type: "text/plain;charset=utf-8" }), `${file ? fileBaseName(file.name) : "text"}.txt`)}>
              {tr("Download .txt")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
