"use client";

import { useTr } from "@/i18n/tr";
import { useDeferredValue, useMemo, useRef, useState } from "react";
import CopyButton from "@/components/ui/CopyButton";
import { downloadBlob } from "@/lib/download";
import { formatBytes, formatNumber } from "@/lib/format";
import { formatJson, jsonStats, minifyJson, parseJson } from "@/lib/json-tools";

const SAMPLE = '{"name":"Ana","age":30,"languages":["es","en"],"address":{"city":"Madrid","zip":"28001"},"active":true,"score":9.50}';

export default function JsonFormatter() {
  const tr = useTr();
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"format" | "minify">("format");
  const [indent, setIndent] = useState<"2" | "4" | "tab">("2");
  const [sortKeys, setSortKeys] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const deferred = useDeferredValue(text);

  const parsed = useMemo(() => (deferred.trim() === "" ? null : parseJson(deferred)), [deferred]);
  const output = useMemo(() => {
    if (!parsed || !parsed.ok) return "";
    return mode === "format" ? formatJson(parsed.node, { indent: indent === "tab" ? "\t" : Number(indent), sortKeys }) : minifyJson(parsed.node, sortKeys);
  }, [parsed, mode, indent, sortKeys]);
  const stats = useMemo(() => (parsed && parsed.ok ? jsonStats(parsed.node) : null), [parsed]);

  const excerpt = useMemo(() => {
    if (!parsed || parsed.ok) return null;
    const line = deferred.replace(/^\uFEFF/, "").split("\n")[parsed.error.line - 1] ?? "";
    const from = Math.max(0, parsed.error.column - 40);
    return { text: line.slice(from, from + 80), caret: parsed.error.column - 1 - from };
  }, [parsed, deferred]);

  function jump() {
    if (!parsed || parsed.ok || !area.current) return;
    area.current.focus();
    area.current.setSelectionRange(parsed.error.offset, Math.min(deferred.length, parsed.error.offset + 1));
  }

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <label className="label" htmlFor="js-input">
            {tr("JSON input")}
          </label>
          <span className="text-xs text-muted">{text ? formatBytes(new Blob([text]).size) : ""}</span>
        </div>
        <textarea id="js-input" ref={area} className="input min-h-[220px] resize-y font-mono text-sm leading-6" spellCheck={false} placeholder={tr("Paste JSON here, for example {\"name\": \"Ana\"}")} value={text} onChange={(e) => setText(e.target.value)} />
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" onClick={() => setText(SAMPLE)}>
            {tr("Insert example")}
          </button>
          <button type="button" className="btn btn-sm" disabled={!text} onClick={() => setText("")}>
            {tr("Clear")}
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={async () => {
              try {
                setText(await navigator.clipboard.readText());
              } catch {
                /* clipboard read needs permission; pasting with the keyboard always works */
              }
            }}
          >
            {tr("Paste from clipboard")}
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {parsed === null && <p className="text-muted">{tr("Paste some JSON to check it.")}</p>}
        {parsed && !parsed.ok && (
          <div className="alert-error space-y-2" role="alert">
            <p className="font-semibold">
              {tr("Invalid JSON · line")} {parsed.error.line}{tr(", column")} {parsed.error.column}
            </p>
            <p>{tr(parsed.error.message)}</p>
            {excerpt && (
              <pre className="overflow-x-auto rounded-md bg-surface px-2 py-1 text-xs text-fg">
                {excerpt.text}
                {"\n"}
                {" ".repeat(Math.max(0, excerpt.caret))}^
              </pre>
            )}
            <button type="button" className="btn btn-sm" onClick={jump}>
              {tr("Jump to error")}
            </button>
          </div>
        )}
        {parsed && parsed.ok && stats && (
          <div className="rounded-xl border border-brand/40 bg-brand/5 px-4 py-3">
            <p className="font-semibold">{tr("Valid JSON")}</p>
            <p className="text-sm text-muted">
              {formatNumber(stats.values)} {tr("values ·")} {formatNumber(stats.keys)} {tr("keys ·")} {formatNumber(stats.objects)} {tr("objects ·")} {formatNumber(stats.arrays)} {tr("arrays · depth")} {stats.depth}
            </p>
            {parsed.duplicateKeys.length > 0 && (
              <p className="mt-1 text-sm text-danger">
                {tr("Warning: the key")}{parsed.duplicateKeys.length > 1 ? "s" : ""} {parsed.duplicateKeys.map((k) => `“${k}”`).join(", ")} appear{parsed.duplicateKeys.length > 1 ? "" : "s"} {tr("more than once in the same object. Most readers keep only the last value.")}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="seg self-end" role="group" aria-label={tr("Output mode")}>
          <button type="button" aria-pressed={mode === "format"} onClick={() => setMode("format")}>
            {tr("Format")}
          </button>
          <button type="button" aria-pressed={mode === "minify"} onClick={() => setMode("minify")}>
            {tr("Minify")}
          </button>
        </div>
        <div>
          <label className="label" htmlFor="js-indent">
            {tr("Indentation")}
          </label>
          <select id="js-indent" className="input" value={indent} disabled={mode === "minify"} onChange={(e) => setIndent(e.target.value as "2" | "4" | "tab")}>
            <option value="2">{tr("2 spaces")}</option>
            <option value="4">{tr("4 spaces")}</option>
            <option value="tab">{tr("Tab")}</option>
          </select>
        </div>
        <label className="flex min-h-[44px] items-center gap-2 self-end text-sm">
          <input type="checkbox" className="h-4 w-4 accent-[rgb(var(--brand))]" checked={sortKeys} onChange={(e) => setSortKeys(e.target.checked)} />
          {tr("Sort keys A to Z")}
        </label>
      </div>

      <div>
        <label className="label" htmlFor="js-output">
          {tr("Result")}
        </label>
        <textarea id="js-output" readOnly className="input min-h-[220px] resize-y font-mono text-sm leading-6" value={output} placeholder={tr("The formatted JSON appears here once the input is valid.")} />
        <div className="mt-2 flex flex-wrap gap-2">
          <CopyButton text={output} label={tr("Copy result")} />
          <button type="button" className="btn btn-sm" disabled={!output} onClick={() => downloadBlob(new Blob([output], { type: "application/json" }), mode === "format" ? "formatted.json" : "minified.json")}>
            {tr("Download .json")}
          </button>
          <button type="button" className="btn btn-sm" disabled={!output} onClick={() => setText(output)}>
            {tr("Use result as input")}
          </button>
        </div>
      </div>
    </div>
  );
}
