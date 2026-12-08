"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { bytesToBlob, downloadBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { LINE_HEIGHT, buildEditedPdf, listFormFields, unsupportedChars, type Annotation, type FormFieldInfo, type FormValue, type ImageAnnotation } from "@/lib/pdf-edit";
import { checkPdf, pdfErrorCode } from "@/lib/pdf-tools";
import { openPdf, type PdfDocument, type PdfPage } from "@/lib/pdfjs";
import { errorCode, ToolError } from "@/lib/tool-error";
import { fmt } from "@/lib/fmt";
import type { Locale } from "@/i18n/config";
import { labelsFor } from "./labels";

type Mode = "select" | "text" | "highlight" | "cover" | "image";
type PageState = { source: number; rotate: number };
type Draft = { page: number; u0: number; v0: number; u1: number; v1: number };

const MAX_BYTES = 100 * 1024 * 1024;
const MAX_PAGES = 400;
const FONT = "Helvetica, Arial, 'Liberation Sans', sans-serif";
let nextId = 1;
const newId = () => `ann-${nextId++}`;

function PageCanvas({ page, rotation, zoom }: { page: PdfPage; rotation: number; zoom: number }) {
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  const viewport = useMemo(() => page.getViewport({ scale: zoom, rotation }), [page, zoom, rotation]);

  useEffect(() => {
    const el = holder.current;
    if (!el || typeof IntersectionObserver === "undefined") return setNear(true);
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: "800px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const chain = useRef<Promise<unknown>>(Promise.resolve());
  useEffect(() => {
    const c = canvas.current;
    if (!near || !c) return;
    let cancelled = false;
    let task: { promise: Promise<void>; cancel(): void } | null = null;
    // Renders on one canvas must not overlap, so each run waits for the previous one to settle.
    chain.current = chain.current.then(async () => {
      if (cancelled) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.floor(viewport.width * dpr);
      c.height = Math.floor(viewport.height * dpr);
      task = page.render({ canvasContext: ctx, viewport, transform: [dpr, 0, 0, dpr, 0, 0] });
      await task.promise.catch(() => undefined);
    });
    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [near, page, viewport]);

  return (
    <div ref={holder} style={{ width: viewport.width, height: viewport.height }} className="relative bg-white">
      <canvas ref={canvas} style={{ width: viewport.width, height: viewport.height }} className="block" />
    </div>
  );
}

export default function PdfEditor({ locale }: { locale: Locale }) {
  const t = labelsFor(locale);
  const [fileName, setFileName] = useState("");
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [doc, setDoc] = useState<PdfDocument | null>(null);
  const [pdfPages, setPdfPages] = useState<PdfPage[]>([]);
  const [pages, setPages] = useState<PageState[]>([]);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [mode, setMode] = useState<Mode>("text");
  const [selected, setSelected] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1.2);
  const [size, setSize] = useState(14);
  const [textColor, setTextColor] = useState("#111111");
  const [highlightColor, setHighlightColor] = useState("#ffe600");
  const [coverColor, setCoverColor] = useState("#ffffff");
  const [pendingImage, setPendingImage] = useState<{ bytes: Uint8Array; mime: "image/png" | "image/jpeg"; url: string; aspect: number } | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [fields, setFields] = useState<FormFieldInfo[]>([]);
  const [values, setValues] = useState<Record<string, string | boolean>>({});
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const downPoint = useRef<{ u: number; v: number } | null>(null);
  const dragging = useRef<{ id: string; u: number; v: number; startU: number; startV: number } | null>(null);
  const urls = useRef<string[]>([]);
  const imageUrls = useRef(new Map<string, string>());
  const urlFor = (a: ImageAnnotation) => {
    let u = imageUrls.current.get(a.id);
    if (!u) {
      u = URL.createObjectURL(new Blob([a.bytes as BlobPart], { type: a.mime }));
      imageUrls.current.set(a.id, u);
      urls.current.push(u);
    }
    return u;
  };

  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);
  useEffect(() => () => void doc?.destroy(), [doc]);

  const geometry = useCallback((i: number) => {
    const p = pdfPages[pages[i].source];
    const rotation = (p.rotate + pages[i].rotate) % 360;
    return { p, rotation, viewport: p.getViewport({ scale: zoom, rotation }) };
  }, [pdfPages, pages, zoom]);

  async function open(list: File[]) {
    const f = list[0];
    setError("");
    setDone("");
    if (f.type !== "application/pdf" && !/\.pdf$/i.test(f.name)) return setError(t.errNotPdf);
    if (f.size > MAX_BYTES) return setError(fmt(t.errTooBig, { size: formatBytes(f.size), max: formatBytes(MAX_BYTES) }));
    setLoading(true);
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      const d = await openPdf(data);
      if (d.numPages > MAX_PAGES) {
        await d.destroy();
        setError(fmt(t.errTooManyPages, { n: d.numPages, max: MAX_PAGES }));
        return;
      }
      const list2: PdfPage[] = [];
      for (let i = 1; i <= d.numPages; i++) list2.push(await d.getPage(i));
      let formFields: FormFieldInfo[] = [];
      try {
        formFields = await listFormFields(data);
      } catch {
        /* a PDF without a readable form simply has no fields */
      }
      setDoc(d);
      setBytes(data);
      setFileName(f.name);
      setPdfPages(list2);
      setPages(list2.map((_, i) => ({ source: i, rotate: 0 })));
      setAnnotations([]);
      setSelected(null);
      setEditing(null);
      setFields(formFields);
      setValues(Object.fromEntries(formFields.map((x) => [x.name, x.value])));
    } catch (e) {
      setError(e instanceof Error && /^The PDF engine/.test(e.message) ? e.message : pdfErrorCode(e) === "password" ? t.errPassword : t.errUnreadable);
    } finally {
      setLoading(false);
    }
  }

  async function pickImage(list: File[]) {
    const f = list[0];
    setError("");
    if (f.type !== "image/png" && f.type !== "image/jpeg") return setError(t.errNotImage);
    const url = URL.createObjectURL(f);
    urls.current.push(url);
    const img = new Image();
    img.src = url;
    await img.decode().catch(() => undefined);
    setPendingImage({ bytes: new Uint8Array(await f.arrayBuffer()), mime: f.type, url, aspect: (img.naturalHeight || 1) / (img.naturalWidth || 1) });
    setMode("image");
  }

  // ----- annotation helpers
  const update = (id: string, patch: Partial<Annotation>) => setAnnotations((all) => all.map((a) => (a.id === id ? ({ ...a, ...patch } as Annotation) : a)));
  const remove = useCallback((id: string) => {
    setAnnotations((all) => all.filter((a) => a.id !== id));
    setSelected((s) => (s === id ? null : s));
    setEditing((s) => (s === id ? null : s));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!selected || editing) return;
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        remove(selected);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, editing, remove]);

  function pointOnPage(e: ReactPointerEvent<HTMLElement>) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    return { u: (e.clientX - r.left) / zoom, v: (e.clientY - r.top) / zoom };
  }

  function overlayDown(i: number, e: ReactPointerEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return;
    const { u, v } = pointOnPage(e);
    const page = pages[i].source;
    setSelected(null);
    if (mode === "text") {
      downPoint.current = { u, v }; // text boxes are created on click, after the browser has finished moving focus
      return;
    } else if (mode === "highlight" || mode === "cover") {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDraft({ page: i, u0: u, v0: v, u1: u, v1: v });
    } else if (mode === "image" && pendingImage) {
      const w = Math.min(180, geometry(i).viewport.width / zoom / 2);
      const a: ImageAnnotation = { id: newId(), kind: "image", page, u, v, w, h: w * pendingImage.aspect, mime: pendingImage.mime, bytes: pendingImage.bytes };
      setAnnotations((all) => [...all, a]);
      setSelected(a.id);
      setMode("select");
    }
  }
  function overlayClick(i: number, e: React.MouseEvent<HTMLDivElement>) {
    if (mode !== "text" || e.target !== e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    const at = downPoint.current ?? { u: (e.clientX - r.left) / zoom, v: (e.clientY - r.top) / zoom };
    downPoint.current = null;
    const a: Annotation = { id: newId(), kind: "text", page: pages[i].source, u: at.u, v: at.v, text: "", size, color: textColor };
    setAnnotations((all) => [...all, a]);
    setEditing(a.id);
    setSelected(a.id);
  }
  function overlayMove(i: number, e: ReactPointerEvent<HTMLDivElement>) {
    if (draft && draft.page === i) {
      const { u, v } = pointOnPage(e);
      setDraft({ ...draft, u1: u, v1: v });
    }
  }
  function overlayUp(i: number) {
    if (!draft || draft.page !== i) return;
    const w = Math.abs(draft.u1 - draft.u0);
    const h = Math.abs(draft.v1 - draft.v0);
    if (w > 3 && h > 3) {
      const a: Annotation = { id: newId(), kind: mode === "highlight" ? "highlight" : "cover", page: pages[i].source, u: Math.min(draft.u0, draft.u1), v: Math.min(draft.v0, draft.v1), w, h, color: mode === "highlight" ? highlightColor : coverColor };
      setAnnotations((all) => [...all, a]);
      setSelected(a.id);
    }
    setDraft(null);
  }

  function annotationDown(a: Annotation, e: ReactPointerEvent<HTMLElement>) {
    e.stopPropagation();
    setSelected(a.id);
    if (a.kind === "text" && mode === "text") return setEditing(a.id);
    if (editing === a.id) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const r = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect();
    dragging.current = { id: a.id, u: a.u, v: a.v, startU: (e.clientX - r.left) / zoom, startV: (e.clientY - r.top) / zoom };
  }
  function annotationMove(e: ReactPointerEvent<HTMLElement>) {
    const d = dragging.current;
    if (!d) return;
    const r = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect();
    update(d.id, { u: d.u + (e.clientX - r.left) / zoom - d.startU, v: d.v + (e.clientY - r.top) / zoom - d.startV });
  }
  const annotationUp = () => (dragging.current = null);

  // ----- page operations
  const countOn = (source: number) => annotations.filter((a) => a.page === source).length;
  const rotate = (i: number) => setPages((all) => all.map((p, k) => (k === i ? { ...p, rotate: (p.rotate + 90) % 360 } : p)));
  const move = (i: number, d: number) =>
    setPages((all) => {
      const t = i + d;
      if (t < 0 || t >= all.length) return all;
      const next = [...all];
      [next[i], next[t]] = [next[t], next[i]];
      return next;
    });
  function removePage(i: number) {
    if (pages.length === 1) return setError(t.errLastPage);
    const src = pages[i].source;
    if (countOn(src) > 0 && !window.confirm(t.confirmDelete)) return;
    setAnnotations((all) => all.filter((a) => a.page !== src));
    setPages((all) => all.filter((_, k) => k !== i));
  }

  // ----- export
  const badChars = useMemo(() => [...new Set(annotations.filter((a) => a.kind === "text").flatMap((a) => unsupportedChars((a as { text: string }).text)))], [annotations]);
  const changedFields: FormValue[] = fields.filter((f) => !f.readOnly && values[f.name] !== f.value).map((f) => ({ name: f.name, value: values[f.name] }));
  const fieldBadChars = [...new Set(changedFields.flatMap((f) => (typeof f.value === "string" ? unsupportedChars(f.value) : [])))];

  async function download() {
    if (!bytes) return;
    setError("");
    setDone("");
    setBusy(true);
    try {
      const clean = annotations.filter((a) => a.kind !== "text" || a.text.trim() !== "");
      const out = await buildEditedPdf(bytes, { pages, annotations: clean, fields: changedFields });
      const check = await checkPdf(out);
      if (!check.valid || check.pages !== pages.length) throw new ToolError("invalid-result");
      downloadBlob(bytesToBlob(out, "application/pdf"), `${fileBaseName(fileName)}-edited.pdf`);
      setDone(fmt(t.done, { name: `${fileBaseName(fileName)}-edited.pdf`, pages: t.pagesCount(check.pages), size: formatBytes(out.length) }));
    } catch (e) {
      setError(errorCode(e) === "invalid-result" ? t.errInvalidResult : errorCode(e) === "no-pages" ? t.errLastPage : `${t.errSaveFailed} ${fieldBadChars.length || badChars.length ? t.errSaveChars : t.errSaveOther}`);
    } finally {
      setBusy(false);
    }
  }

  const modes: { id: Mode; label: string }[] = [
    { id: "select", label: t.modeSelect },
    { id: "text", label: t.modeText },
    { id: "highlight", label: t.modeHighlight },
    { id: "cover", label: t.modeCover },
    { id: "image", label: t.modeImage },
  ];
  const sel = annotations.find((a) => a.id === selected) ?? null;

  return (
    <div className="space-y-5">
      <FileDrop accept="application/pdf,.pdf" multiple={false} onFiles={open} title={bytes ? t.dropOpen : t.dropEmpty} hint={t.dropHint} buttonLabel={t.choose} />
      {loading && <p className="text-muted">{t.opening}</p>}
      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}

      {bytes && doc && pages.length > 0 && (
        <>
          <div className="sticky top-0 z-30 space-y-2 rounded-xl border border-line bg-surface p-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <div className="seg" role="group" aria-label={t.toolGroup}>
                {modes.map((m) => (
                  <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => (m.id === "image" && !pendingImage ? document.getElementById("pe-image")?.click() : setMode(m.id))}>
                    {m.label}
                  </button>
                ))}
              </div>
              <input id="pe-image" type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(e) => e.target.files && e.target.files[0] && pickImage([e.target.files[0]])} />
              {mode === "text" && (
                <>
                  <label className="text-sm" htmlFor="pe-size">
                    {t.size}
                  </label>
                  <select id="pe-size" className="input !w-20 !min-h-[36px] !py-1" value={size} onChange={(e) => setSize(Number(e.target.value))}>
                    {[8, 10, 12, 14, 16, 18, 24, 32].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <input aria-label={t.textColour} type="color" className="h-9 w-10 rounded border border-line bg-surface p-1" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
                </>
              )}
              {mode === "highlight" && <input aria-label={t.highlightColour} type="color" className="h-9 w-10 rounded border border-line bg-surface p-1" value={highlightColor} onChange={(e) => setHighlightColor(e.target.value)} />}
              {mode === "cover" && <input aria-label={t.boxColour} type="color" className="h-9 w-10 rounded border border-line bg-surface p-1" value={coverColor} onChange={(e) => setCoverColor(e.target.value)} />}
              <div className="ml-auto flex items-center gap-2">
                <button type="button" className="btn btn-sm" aria-label={t.zoomOut} onClick={() => setZoom((z) => Math.max(0.5, Math.round((z - 0.2) * 10) / 10))}>
                  −
                </button>
                <span className="w-12 text-center text-sm tabular-nums">{Math.round(zoom * 100)}%</span>
                <button type="button" className="btn btn-sm" aria-label={t.zoomIn} onClick={() => setZoom((z) => Math.min(3, Math.round((z + 0.2) * 10) / 10))}>
                  +
                </button>
                <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={download}>
                  {busy ? t.saving : t.download}
                </button>
              </div>
            </div>
            <p className="text-xs text-muted">
              {mode === "text" && t.hintText}
              {mode === "highlight" && t.hintHighlight}
              {mode === "cover" && t.hintCover}
              {mode === "image" && (pendingImage ? t.hintImageReady : t.hintImageNeeded)}
              {mode === "select" && t.hintSelect}
              {" · "}
              {t.itemsAdded(annotations.length)}
            </p>
            <div className="flex min-h-[36px] flex-wrap items-center gap-2 text-sm">
              {!sel && <span className="text-muted">{t.nothingSelected}</span>}
              {sel && (
                <>
                <span className="font-medium">{fmt(t.selected, { kind: t.kinds[sel.kind === "highlight" || sel.kind === "cover" || sel.kind === "image" ? sel.kind : "text"] })}</span>
                {sel.kind === "image" && (
                  <>
                    <button type="button" className="btn btn-sm" onClick={() => update(sel.id, { w: sel.w * 0.85, h: sel.h * 0.85 })}>
                      {t.smaller}
                    </button>
                    <button type="button" className="btn btn-sm" onClick={() => update(sel.id, { w: sel.w * 1.15, h: sel.h * 1.15 })}>
                      {t.larger}
                    </button>
                  </>
                )}
                {sel.kind === "text" && (
                  <>
                    <button type="button" className="btn btn-sm" onClick={() => update(sel.id, { size: Math.max(6, sel.size - 2) })}>
                      A−
                    </button>
                    <button type="button" className="btn btn-sm" onClick={() => update(sel.id, { size: sel.size + 2 })}>
                      A+
                    </button>
                  </>
                )}
                <button type="button" className="btn btn-sm" onClick={() => remove(sel.id)}>
                  {t.deleteItem}
                </button>
                </>
              )}
            </div>
          </div>

          {(badChars.length > 0 || fieldBadChars.length > 0) && (
            <p className="alert-error" role="alert">
              {fmt(t.badChars, { chars: [...badChars, ...fieldBadChars].join(" ") })}
            </p>
          )}
          {done && (
            <p className="rounded-xl border border-brand/40 bg-brand/5 px-4 py-3 text-sm" aria-live="polite">
              {done}
            </p>
          )}

          {fields.length > 0 && (
            <details className="rounded-xl border border-line bg-surface p-4" open>
              <summary className="cursor-pointer font-semibold">{fmt(t.formTitle, { n: fields.length })}</summary>
              <p className="mt-1 text-xs text-muted">{t.formHint}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {fields.map((f, i) => {
                  const id = `pe-field-${i}`;
                  return (
                    <div key={f.name}>
                      <label className="label break-all" htmlFor={id}>
                        {f.name}
                        {f.readOnly ? t.readOnly : ""}
                      </label>
                      {f.type === "checkbox" ? (
                        <input id={id} type="checkbox" disabled={f.readOnly} className="h-5 w-5 accent-[rgb(var(--brand))]" checked={values[f.name] === true} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.checked }))} />
                      ) : f.type === "text" ? (
                        <input id={id} className="input" disabled={f.readOnly} value={String(values[f.name] ?? "")} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))} />
                      ) : (
                        <select id={id} className="input" disabled={f.readOnly} value={String(values[f.name] ?? "")} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}>
                          <option value="">{t.none}</option>
                          {f.options.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  );
                })}
              </div>
            </details>
          )}

          <div className="space-y-6 overflow-x-auto rounded-xl bg-bg p-2 sm:p-4" data-testid="pages">
            {pages.map((ps, i) => {
              const { p, rotation, viewport } = geometry(i);
              const here = annotations.filter((a) => a.page === ps.source);
              return (
                <section key={`${ps.source}-${i}`} aria-label={fmt(t.pageAria, { i: i + 1 })} className="mx-auto w-fit">
                  <div className="mb-1 flex flex-wrap items-center gap-1 text-sm">
                    <span className="mr-2 font-medium">
                      {fmt(t.pageOf, { i: i + 1, n: pages.length })}
                    </span>
                    <button type="button" className="btn btn-sm" title={countOn(ps.source) ? t.rotateBlocked : t.rotateTitle} disabled={countOn(ps.source) > 0} aria-label={fmt(t.rotateAria, { i: i + 1 })} onClick={() => rotate(i)}>
                      {t.rotate}
                    </button>
                    <button type="button" className="btn btn-sm" disabled={i === 0} aria-label={fmt(t.moveUp, { i: i + 1 })} onClick={() => move(i, -1)}>
                      ↑
                    </button>
                    <button type="button" className="btn btn-sm" disabled={i === pages.length - 1} aria-label={fmt(t.moveDown, { i: i + 1 })} onClick={() => move(i, 1)}>
                      ↓
                    </button>
                    <button type="button" className="btn btn-sm" aria-label={fmt(t.delAria, { i: i + 1 })} onClick={() => removePage(i)}>
                      {t.del}
                    </button>
                  </div>
                  <div className="relative shadow-md" style={{ width: viewport.width, height: viewport.height }}>
                    <PageCanvas page={p} rotation={rotation} zoom={zoom} />
                    <div
                      data-page-overlay={i}
                      className="absolute inset-0"
                      style={{ cursor: mode === "select" ? "default" : mode === "text" ? "text" : "crosshair", touchAction: mode === "select" ? "auto" : "none" }}
                      onPointerDown={(e) => overlayDown(i, e)}
                      onClick={(e) => overlayClick(i, e)}
                      onPointerMove={(e) => overlayMove(i, e)}
                      onPointerUp={() => overlayUp(i)}
                    >
                      {here.map((a) => {
                        const isSel = a.id === selected;
                        const common = { left: a.u * zoom, top: a.v * zoom } as const;
                        const ring = isSel ? "outline outline-2 outline-offset-2 outline-[#0b7a75]" : "";
                        if (a.kind === "text") {
                          const lines = a.text.split("\n");
                          const fs = a.size * zoom;
                          return editing === a.id ? (
                            <textarea
                              key={a.id}
                              autoFocus
                              aria-label={t.textAria}
                              className="absolute resize-none overflow-hidden border border-dashed border-[#0b7a75] bg-white/80 p-0 outline-none"
                              style={{ ...common, fontSize: fs, lineHeight: LINE_HEIGHT, color: a.color, fontFamily: FONT, width: Math.max(8, ...lines.map((l) => l.length)) * fs * 0.6 + 12, height: lines.length * fs * LINE_HEIGHT + 4 }}
                              rows={lines.length}
                              value={a.text}
                              onChange={(e) => update(a.id, { text: e.target.value })}
                              onBlur={() => {
                                setEditing(null);
                                if (a.text.trim() === "") remove(a.id);
                              }}
                              onKeyDown={(e) => e.key === "Escape" && (e.currentTarget.blur())}
                            />
                          ) : (
                            <div key={a.id} data-annotation="text" className={`absolute cursor-move select-none whitespace-pre ${ring}`} style={{ ...common, fontSize: fs, lineHeight: LINE_HEIGHT, color: a.color, fontFamily: FONT }} onPointerDown={(e) => annotationDown(a, e)} onPointerMove={annotationMove} onPointerUp={annotationUp}>
                              {a.text}
                            </div>
                          );
                        }
                        if (a.kind === "image") {
                          const url = urlFor(a);
                          return (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img key={a.id} data-annotation="image" alt={t.imageAlt} src={url} draggable={false} className={`absolute cursor-move select-none ${ring}`} style={{ ...common, width: a.w * zoom, height: a.h * zoom }} onPointerDown={(e) => annotationDown(a, e)} onPointerMove={annotationMove} onPointerUp={annotationUp} />
                          );
                        }
                        return (
                          <div key={a.id} data-annotation={a.kind} className={`absolute cursor-move ${ring}`} style={{ ...common, width: a.w * zoom, height: a.h * zoom, background: a.color, opacity: a.kind === "highlight" ? 0.35 : 1 }} onPointerDown={(e) => annotationDown(a, e)} onPointerMove={annotationMove} onPointerUp={annotationUp} />
                        );
                      })}
                      {draft && draft.page === i && (
                        <div className="pointer-events-none absolute border border-dashed border-[#0b7a75]" style={{ left: Math.min(draft.u0, draft.u1) * zoom, top: Math.min(draft.v0, draft.v1) * zoom, width: Math.abs(draft.u1 - draft.u0) * zoom, height: Math.abs(draft.v1 - draft.v0) * zoom, background: mode === "highlight" ? highlightColor : coverColor, opacity: mode === "highlight" ? 0.35 : 0.8 }} />
                      )}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
