"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { docxToHtml, MAX_DOCX_BYTES } from "@/lib/docx-import";
import { htmlToDocxBlob } from "@/lib/docx-export";
import { downloadBlob } from "@/lib/download";
import { formatBytes, formatNumber } from "@/lib/format";
import { isSafeHref, sanitizeHtml } from "@/lib/html-sanitize";
import { splitWords } from "@/lib/text-stats";
import { errorCode } from "@/lib/tool-error";
import { fmt } from "@/lib/fmt";
import type { Locale } from "@/i18n/config";
import { labelsFor } from "./labels";

const EMPTY = "<p><br></p>";
const MAX_IMAGE = 5 * 1024 * 1024;

// Scoped styles: Tailwind's reset removes list bullets, heading sizes and table borders inside the page.
const CSS = `
.mavlo-doc{background:#fff;color:#111;font-family:Calibri,Carlito,Arial,sans-serif;font-size:16px;line-height:1.55;padding:40px 48px;min-height:420px;outline:none}
.mavlo-doc p{margin:0 0 .7em}
.mavlo-doc h1{font-size:2em;font-weight:700;margin:.6em 0 .4em;line-height:1.2}
.mavlo-doc h2{font-size:1.5em;font-weight:700;margin:.6em 0 .4em;line-height:1.25}
.mavlo-doc h3{font-size:1.25em;font-weight:700;margin:.6em 0 .4em}
.mavlo-doc h4,.mavlo-doc h5,.mavlo-doc h6{font-size:1.05em;font-weight:700;margin:.6em 0 .4em}
.mavlo-doc ul{list-style:disc;padding-left:1.6em;margin:0 0 .7em}
.mavlo-doc ol{list-style:decimal;padding-left:1.6em;margin:0 0 .7em}
.mavlo-doc li{margin:.15em 0}
.mavlo-doc a{color:#0563c1;text-decoration:underline}
.mavlo-doc table{border-collapse:collapse;margin:0 0 .9em;width:100%}
.mavlo-doc td,.mavlo-doc th{border:1px solid #999;padding:6px 8px;vertical-align:top;min-width:40px}
.mavlo-doc th{background:#f1f1f1;font-weight:700}
.mavlo-doc img{max-width:100%;height:auto}
.mavlo-doc blockquote{border-left:3px solid #bbb;margin:0 0 .7em;padding-left:1em;color:#444}
.mavlo-doc hr{border:0;border-top:1px solid #999;margin:1em 0}
`;

type ActiveState = { bold?: boolean; italic?: boolean; underline?: boolean; strike?: boolean; ul?: boolean; ol?: boolean; left?: boolean; center?: boolean; right?: boolean; full?: boolean; block: string };

function Btn({ label, onClick, active, children, disabled }: { label: string; onClick: () => void; active?: boolean; children: ReactNode; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={active} disabled={disabled} className={`btn btn-sm !min-w-[36px] ${active ? "!bg-brand/15 !border-brand" : ""}`} onMouseDown={(e) => e.preventDefault()} onClick={onClick}>
      {children}
    </button>
  );
}

export default function DocxEditor({ locale }: { locale: Locale }) {
  const t = labelsFor(locale);
  const editor = useRef<HTMLDivElement>(null);
  const saved = useRef<Range | null>(null);
  const [name, setName] = useState("document");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [warnings, setWarnings] = useState<string[]>([]);
  const [words, setWords] = useState(0);
  const [chars, setChars] = useState(0);
  const [active, setActive] = useState<ActiveState>({ block: "p" });
  const [panel, setPanel] = useState<"" | "link" | "table">("");
  const [link, setLink] = useState("https://");
  const [rows, setRows] = useState("3");
  const [cols, setCols] = useState("3");
  const [info, setInfo] = useState("");

  const count = useCallback(() => {
    const text = editor.current?.innerText ?? "";
    setWords(splitWords(text).length);
    setChars(Array.from(text.replace(/\n/g, "")).length);
  }, []);

  const refresh = useCallback(() => {
    const el = editor.current;
    const sel = window.getSelection();
    if (!el || !sel || sel.rangeCount === 0 || !el.contains(sel.anchorNode)) return;
    const q = (c: string) => {
      try {
        return document.queryCommandState(c);
      } catch {
        return false;
      }
    };
    let block = "p";
    try {
      block = String(document.queryCommandValue("formatBlock") || "p").toLowerCase().replace(/^heading (\d)$/, "h$1");
    } catch {
      /* not supported */
    }
    setActive({ bold: q("bold"), italic: q("italic"), underline: q("underline"), strike: q("strikeThrough"), ul: q("insertUnorderedList"), ol: q("insertOrderedList"), left: q("justifyLeft"), center: q("justifyCenter"), right: q("justifyRight"), full: q("justifyFull"), block });
  }, []);

  useEffect(() => {
    if (editor.current && editor.current.innerHTML === "") editor.current.innerHTML = EMPTY;
    try {
      document.execCommand("defaultParagraphSeparator", false, "p");
    } catch {
      /* ignored */
    }
    document.addEventListener("selectionchange", refresh);
    return () => document.removeEventListener("selectionchange", refresh);
  }, [refresh]);

  const run = (cmd: string, value?: string) => {
    editor.current?.focus();
    document.execCommand(cmd, false, value);
    count();
    refresh();
  };

  const saveSelection = () => {
    const sel = window.getSelection();
    saved.current = sel && sel.rangeCount > 0 && editor.current?.contains(sel.anchorNode) ? sel.getRangeAt(0).cloneRange() : null;
  };
  const restoreSelection = () => {
    editor.current?.focus();
    const sel = window.getSelection();
    if (sel && saved.current) {
      sel.removeAllRanges();
      sel.addRange(saved.current);
    }
  };

  function applyLink() {
    setError("");
    if (!isSafeHref(link)) return setError(t.errLink);
    restoreSelection();
    run("createLink", link.trim());
    setPanel("");
  }

  function insertTable() {
    const r = Math.min(30, Math.max(1, parseInt(rows, 10) || 0));
    const c = Math.min(10, Math.max(1, parseInt(cols, 10) || 0));
    const html = `<table><tbody>${Array.from({ length: r }, () => `<tr>${Array.from({ length: c }, () => "<td><br></td>").join("")}</tr>`).join("")}</tbody></table><p><br></p>`;
    restoreSelection();
    document.execCommand("formatBlock", false, "p"); // a table cannot live inside a heading or list item
    run("insertHTML", html);
    setPanel("");
  }

  async function insertImage(list: File[]) {
    const f = list[0];
    setError("");
    if (!/^image\/(png|jpeg|gif|webp)$/.test(f.type)) return setError(t.errImageType);
    if (f.size > MAX_IMAGE) return setError(fmt(t.errImageBig, { size: formatBytes(f.size), max: formatBytes(MAX_IMAGE) }));
    const url = await new Promise<string>((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result));
      r.onerror = () => rej(new Error("read"));
      r.readAsDataURL(f);
    });
    restoreSelection();
    run("insertImage", url);
  }

  async function open(list: File[]) {
    const f = list[0];
    setError("");
    setWarnings([]);
    setInfo("");
    if (!/\.docx$/i.test(f.name) && !/\.doc$/i.test(f.name)) return setError(t.errNotDocx);
    if (f.size > MAX_DOCX_BYTES) return setError(fmt(t.errTooBig, { size: formatBytes(f.size), max: formatBytes(MAX_DOCX_BYTES) }));
    setLoading(true);
    try {
      const { html, warnings: w } = await docxToHtml(f);
      if (editor.current) editor.current.innerHTML = html.trim() === "" ? EMPTY : html;
      setName(f.name.replace(/\.docx?$/i, "") || "document");
      setWarnings(w);
      setInfo(fmt(t.opened, { name: f.name, size: formatBytes(f.size) }));
      count();
    } catch (e) {
      {
      const code = errorCode(e);
      setError(code === "old-doc" ? t.errOldDoc : code === "not-docx" ? t.errNotDocxFile : code === "unreadable" ? t.errUnreadable : t.errOpen);
    }
    } finally {
      setLoading(false);
    }
  }

  function startNew() {
    if (words > 0 && !window.confirm(t.confirmNew)) return;
    if (editor.current) editor.current.innerHTML = EMPTY;
    setName("document");
    setInfo("");
    setWarnings([]);
    count();
  }

  async function download() {
    if (!editor.current) return;
    setBusy(true);
    setError("");
    try {
      const title = name.trim() || "document";
      const blob = await htmlToDocxBlob(editor.current.innerHTML, title);
      downloadBlob(blob, `${title.replace(/[\\/:*?"<>|]+/g, "_")}.docx`);
      setInfo(fmt(t.saved, { name: title, size: formatBytes(blob.size) }));
    } catch {
      setError(t.errSave);
    } finally {
      setBusy(false);
    }
  }

  function onPaste(e: React.ClipboardEvent<HTMLDivElement>) {
    e.preventDefault();
    const html = e.clipboardData.getData("text/html");
    const text = e.clipboardData.getData("text/plain");
    if (html) document.execCommand("insertHTML", false, sanitizeHtml(html));
    else document.execCommand("insertText", false, text);
    count();
  }

  const a = active;
  return (
    <div className="space-y-4">
      <style>{CSS}</style>
      <FileDrop accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" multiple={false} onFiles={open} title={t.dropTitle} hint={t.dropHint} buttonLabel={t.dropButton} />
      {loading && <p className="text-muted">{t.opening}</p>}
      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}
      {info && <p className="rounded-xl border border-line bg-bg px-4 py-3 text-sm text-muted">{info}</p>}
      {warnings.length > 0 && (
        <details className="rounded-xl border border-line px-4 py-3 text-sm">
          <summary className="cursor-pointer font-medium">{fmt(t.simplified, { n: warnings.length })}</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            {warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </details>
      )}

      <div className="sticky top-0 z-30 space-y-2 rounded-xl border border-line bg-surface p-2" role="toolbar" aria-label={t.toolbar}>
        <div className="flex flex-wrap items-center gap-1">
          <select aria-label={t.paragraphStyle} className="input !w-36 !min-h-[36px] !py-1 text-sm" value={["h1", "h2", "h3"].includes(a.block) ? a.block : "p"} onChange={(e) => run("formatBlock", e.target.value)}>
            <option value="p">{t.normal}</option>
            <option value="h1">{t.h1}</option>
            <option value="h2">{t.h2}</option>
            <option value="h3">{t.h3}</option>
          </select>
          <Btn label={t.bold} active={a.bold} onClick={() => run("bold")}>
            <b>B</b>
          </Btn>
          <Btn label={t.italic} active={a.italic} onClick={() => run("italic")}>
            <i>I</i>
          </Btn>
          <Btn label={t.underline} active={a.underline} onClick={() => run("underline")}>
            <u>U</u>
          </Btn>
          <Btn label={t.strike} active={a.strike} onClick={() => run("strikeThrough")}>
            <s>S</s>
          </Btn>
          <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
          <Btn label={t.bullets} active={a.ul} onClick={() => run("insertUnorderedList")}>
            {t.bulletsShort}
          </Btn>
          <Btn label={t.numbers} active={a.ol} onClick={() => run("insertOrderedList")}>
            {t.numbersShort}
          </Btn>
          <Btn label={t.outdent} onClick={() => run("outdent")}>
            ⇤
          </Btn>
          <Btn label={t.indent} onClick={() => run("indent")}>
            ⇥
          </Btn>
          <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
          <Btn label={t.alignLeft} active={a.left} onClick={() => run("justifyLeft")}>
            ⬅
          </Btn>
          <Btn label={t.alignCentre} active={a.center} onClick={() => run("justifyCenter")}>
            ↔
          </Btn>
          <Btn label={t.alignRight} active={a.right} onClick={() => run("justifyRight")}>
            ➡
          </Btn>
          <Btn label={t.justify} active={a.full} onClick={() => run("justifyFull")}>
            ☰
          </Btn>
          <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
          <Btn label={t.insertLink} onClick={() => (saveSelection(), setPanel(panel === "link" ? "" : "link"))}>
            🔗
          </Btn>
          <Btn label={t.removeLink} onClick={() => run("unlink")}>
            ⛓
          </Btn>
          <Btn label={t.insertTable} onClick={() => (saveSelection(), setPanel(panel === "table" ? "" : "table"))}>
            ▦
          </Btn>
          <label className="btn btn-sm !min-w-[36px] cursor-pointer" title={t.insertImage} onMouseDown={saveSelection}>
            🖼
            <input type="file" accept="image/png,image/jpeg,image/gif,image/webp" aria-label={t.insertImage} className="sr-only" onChange={(e) => (e.target.files?.[0] && insertImage([e.target.files[0]]), (e.target.value = ""))} />
          </label>
          <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
          <Btn label={t.clearFormat} onClick={() => run("removeFormat")}>
            Tx
          </Btn>
          <Btn label={t.undo} onClick={() => run("undo")}>
            ↶
          </Btn>
          <Btn label={t.redo} onClick={() => run("redo")}>
            ↷
          </Btn>
        </div>
        {panel === "link" && (
          <div className="flex flex-wrap items-end gap-2">
            <div className="min-w-[220px] flex-1">
              <label className="label" htmlFor="de-link">
                {t.linkAddress}
              </label>
              <input id="de-link" className="input" value={link} onChange={(e) => setLink(e.target.value)} onKeyDown={(e) => e.key === "Enter" && applyLink()} />
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={applyLink}>
              {t.applyLink}
            </button>
          </div>
        )}
        {panel === "table" && (
          <div className="flex flex-wrap items-end gap-2">
            <div className="w-24">
              <label className="label" htmlFor="de-rows">
                {t.rows}
              </label>
              <input id="de-rows" className="input" inputMode="numeric" value={rows} onChange={(e) => setRows(e.target.value)} />
            </div>
            <div className="w-24">
              <label className="label" htmlFor="de-cols">
                {t.columns}
              </label>
              <input id="de-cols" className="input" inputMode="numeric" value={cols} onChange={(e) => setCols(e.target.value)} />
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={insertTable}>
              {t.insertTable}
            </button>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-bg p-2 sm:p-4">
        <div
          ref={editor}
          className="mavlo-doc mx-auto max-w-[820px] rounded shadow-md"
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-label={t.documentLabel}
          spellCheck
          onInput={count}
          onPaste={onPaste}
          data-testid="doc"
        />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          {t.words(words)} · {formatNumber(chars)} {t.characters}
        </p>
        <div className="flex flex-wrap items-end gap-2">
          <div>
            <label className="label" htmlFor="de-name">
              {t.fileName}
            </label>
            <input id="de-name" className="input !w-56" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <button type="button" className="btn" onClick={startNew}>
            {t.newDoc}
          </button>
          <button type="button" className="btn btn-primary" disabled={busy} onClick={download}>
            {busy ? t.saving : t.download}
          </button>
        </div>
      </div>
    </div>
  );
}
