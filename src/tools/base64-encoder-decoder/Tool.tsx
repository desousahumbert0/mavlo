"use client";

import { useTr } from "@/i18n/tr";
import { useMemo, useState } from "react";
import CopyButton from "@/components/ui/CopyButton";
import FileDrop from "@/components/ui/FileDrop";
import { base64ToBytes, bytesToBase64, bytesToUtf8, encodeText } from "@/lib/base64";
import { downloadBlob } from "@/lib/download";
import { formatBytes } from "@/lib/format";

const MAX_FILE = 5 * 1024 * 1024;

export default function Base64Tool() {
  const tr = useTr();
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [text, setText] = useState("");
  const [urlSafe, setUrlSafe] = useState(false);
  const [padding, setPadding] = useState(true);
  const [file, setFile] = useState<{ name: string; type: string; bytes: Uint8Array } | null>(null);
  const [fileError, setFileError] = useState("");

  const result = useMemo(() => {
    if (mode === "encode") {
      if (file) return { kind: "text" as const, value: bytesToBase64(file.bytes, { urlSafe, padding }) };
      return { kind: "text" as const, value: encodeText(text, { urlSafe, padding }) };
    }
    if (text.trim() === "") return { kind: "empty" as const };
    const decoded = base64ToBytes(text);
    if (!decoded.ok) return { kind: "error" as const, error: decoded.error };
    const asText = bytesToUtf8(decoded.bytes);
    return asText.ok ? { kind: "text" as const, value: asText.text, size: decoded.bytes.length } : { kind: "binary" as const, bytes: decoded.bytes, mime: decoded.mime };
  }, [mode, text, urlSafe, padding, file]);

  async function pickFile(list: File[]) {
    const f = list[0];
    setFileError("");
    if (f.size > MAX_FILE) return setFileError(tr("This file is {0}. Files up to {1} can be encoded here.", formatBytes(f.size), formatBytes(MAX_FILE)));
    setFile({ name: f.name, type: f.type, bytes: new Uint8Array(await f.arrayBuffer()) });
  }

  const output = result.kind === "text" ? result.value : "";

  return (
    <div className="space-y-5">
      <div className="seg" role="group" aria-label={tr("Direction")}>
        <button type="button" aria-pressed={mode === "encode"} onClick={() => setMode("encode")}>
          {tr("Encode")}
        </button>
        <button type="button" aria-pressed={mode === "decode"} onClick={() => (setMode("decode"), setFile(null))}>
          {tr("Decode")}
        </button>
      </div>

      <div>
        <label className="label" htmlFor="b64-input">
          {mode === "encode" ? (file ? tr("File: {0} ({1})", file.name, formatBytes(file.bytes.length)) : tr("Text to encode")) : tr("Base64 to decode")}
        </label>
        <textarea
          id="b64-input"
          className="input min-h-[150px] resize-y font-mono text-sm leading-6"
          spellCheck={false}
          disabled={mode === "encode" && !!file}
          placeholder={mode === "encode" ? tr("Type or paste text. Accents and emoji are fine.") : tr("Paste Base64 here, standard or URL-safe.")}
          value={mode === "encode" && file ? "" : text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" disabled={!text && !file} onClick={() => (setText(""), setFile(null), setFileError(""))}>
            {tr("Clear")}
          </button>
          {mode === "encode" && file && (
            <button type="button" className="btn btn-sm" onClick={() => setFile(null)}>
              {tr("Use text instead")}
            </button>
          )}
          {output && (
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setText(output);
                setFile(null);
                setMode(mode === "encode" ? "decode" : "encode");
              }}
            >
              {tr("Swap: use result as input")}
            </button>
          )}
        </div>
      </div>

      {mode === "encode" && (
        <>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="flex min-h-[44px] items-center gap-2">
              <input type="checkbox" className="h-4 w-4 accent-[rgb(var(--brand))]" checked={urlSafe} onChange={(e) => setUrlSafe(e.target.checked)} />
              {tr("URL-safe alphabet (- and _)")}
            </label>
            <label className="flex min-h-[44px] items-center gap-2">
              <input type="checkbox" className="h-4 w-4 accent-[rgb(var(--brand))]" checked={padding} onChange={(e) => setPadding(e.target.checked)} />
              {tr("Add = padding")}
            </label>
          </div>
          <FileDrop accept="*/*" multiple={false} onFiles={pickFile} title={tr("Or encode a file")} hint={tr("Any file up to {0}. It stays on your device.", formatBytes(MAX_FILE))} buttonLabel={tr("Choose file")} />
          {fileError && (
            <p className="alert-error" role="alert">
              {fileError}
            </p>
          )}
        </>
      )}

      <div aria-live="polite" className="space-y-3">
        {result.kind === "error" && (
          <p className="alert-error" role="alert">
            {tr(result.error)}
          </p>
        )}
        {result.kind === "binary" && (
          <div className="rounded-xl border border-line p-4">
            <p className="font-semibold">{tr("Decoded")} {formatBytes(result.bytes.length)} {tr("of data that is not text")}</p>
            <p className="mt-1 text-sm text-muted">{tr("The bytes are not valid UTF-8 text, so they are probably a file such as an image or an archive. Download them as a file instead of reading them here.")}</p>
            <button type="button" className="btn btn-primary mt-3" onClick={() => downloadBlob(new Blob([result.bytes as BlobPart], { type: result.mime || "application/octet-stream" }), "decoded.bin")}>
              {tr("Download decoded.bin")}
            </button>
          </div>
        )}
        {result.kind === "text" && (
          <div>
            <label className="label" htmlFor="b64-output">
              {mode === "encode" ? tr("Base64 result") : tr("Decoded text")}
            </label>
            <textarea id="b64-output" readOnly className="input min-h-[150px] resize-y font-mono text-sm leading-6" value={output} placeholder={tr("The result appears here.")} />
            <div className="mt-2 flex flex-wrap gap-2">
              <CopyButton text={output} label={tr("Copy result")} />
              <button type="button" className="btn btn-sm" disabled={!output} onClick={() => downloadBlob(new Blob([output], { type: "text/plain;charset=utf-8" }), mode === "encode" ? "encoded.txt" : "decoded.txt")}>
                {tr("Download .txt")}
              </button>
              {output && <span className="self-center text-xs text-muted">{formatBytes(new Blob([output]).size)}</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
