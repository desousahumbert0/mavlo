"use client";

import { useTr } from "@/i18n/tr";
import { useCallback, useEffect, useRef, useState } from "react";
import FileDrop from "@/components/ui/FileDrop";
import { downloadBlob, bytesToBlob } from "@/lib/download";
import { fileBaseName, formatBytes } from "@/lib/format";
import { buildEditedPdf, type ImageAnnotation } from "@/lib/pdf-edit";
import { checkPdf, pdfErrorCode } from "@/lib/pdf-tools";
import { openPdf, type PdfDocument, type PdfPage } from "@/lib/pdfjs";
import { inkBounds, recolor, whiteToTransparent } from "@/lib/signature";

const MAX_BYTES = 60 * 1024 * 1024;
const MAX_PAGES = 300;
const INKS = ["#111827", "#1d4ed8", "#b91c1c"];
const PAD_W = 700;
const PAD_H = 240;

type Signature = { bytes: Uint8Array; url: string; aspect: number };
type Placement = { id: number; page: number; u: number; v: number; w: number };
let nextId = 1;

/** Crops transparent margins and returns PNG bytes plus the aspect ratio (height / width). */
async function toSignature(canvas: HTMLCanvasElement): Promise<Signature | null> {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const { width, height } = canvas;
  const data = ctx.getImageData(0, 0, width, height);
  const box = inkBounds(data.data, width, height);
  if (!box) return null;
  const pad = 6;
  const x = Math.max(0, box.x - pad);
  const y = Math.max(0, box.y - pad);
  const w = Math.min(width - x, box.w + pad * 2);
  const h = Math.min(height - y, box.h + pad * 2);
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  out.getContext("2d")?.drawImage(canvas, x, y, w, h, 0, 0, w, h);
  const blob = await new Promise<Blob | null>((r) => out.toBlob(r, "image/png"));
  if (!blob) return null;
  return { bytes: new Uint8Array(await blob.arrayBuffer()), url: URL.createObjectURL(blob), aspect: h / w };
}

function PageView({ page, width }: { page: PdfPage; width: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const chain = useRef<Promise<unknown>>(Promise.resolve());
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: width / base.width });
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, width]);
  return <canvas ref={canvas} style={{ width: viewport.width, height: viewport.height }} className="block bg-white" />;
}

export default function SignPdf() {
  const tr = useTr();
  const [fileName, setFileName] = useState("");
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [doc, setDoc] = useState<PdfDocument | null>(null);
  const [pages, setPages] = useState<PdfPage[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sig, setSig] = useState<Signature | null>(null);
  const [mode, setMode] = useState<"draw" | "upload">("draw");
  const [ink, setInk] = useState(INKS[0]);
  const [strength, setStrength] = useState(60);
  const [useInk, setUseInk] = useState(false);
  const [placements, setPlacements] = useState<Placement[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const [viewWidth, setViewWidth] = useState(640);
  const pad = useRef<HTMLCanvasElement>(null);
  const drawing = useRef<{ x: number; y: number } | null>(null);
  const hasInk = useRef(false);
  const uploadImg = useRef<ImageBitmap | null>(null);
  const holder = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: number; dx: number; dy: number } | null>(null);

  useEffect(() => () => void doc?.destroy(), [doc]);
  useEffect(() => () => (sig ? URL.revokeObjectURL(sig.url) : undefined), [sig]);
  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setViewWidth(Math.max(260, Math.min(820, Math.floor(el.clientWidth)))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [doc]);

  async function pickPdf(list: File[]) {
    const f = list[0];
    setError("");
    setDone("");
    if (f.type !== "application/pdf" && !/\.pdf$/i.test(f.name)) return setError(tr("Please choose a PDF file."));
    if (f.size > MAX_BYTES) return setError(tr("This PDF is too large for this tool (maximum {0}).", formatBytes(MAX_BYTES)));
    setLoading(true);
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      const d = await openPdf(data);
      if (d.numPages > MAX_PAGES) {
        await d.destroy();
        return setError(tr("This PDF has too many pages for this tool (maximum {0}).", String(MAX_PAGES)));
      }
      const ps: PdfPage[] = [];
      for (let i = 1; i <= d.numPages; i++) ps.push(await d.getPage(i));
      setDoc(d);
      setBytes(data);
      setFileName(f.name);
      setPages(ps);
      setCurrent(0);
      setPlacements([]);
      setSelected(null);
    } catch (e) {
      setError(e instanceof Error && /^The PDF engine/.test(e.message) ? e.message : pdfErrorCode(e) === "password" ? tr("This PDF is password-protected. Remove the password first, then try again.") : tr("This file could not be read. It may be damaged or not a real PDF."));
    } finally {
      setLoading(false);
    }
  }

  // ---------- Drawing pad ----------
  const padPoint = (e: React.PointerEvent) => {
    const c = pad.current as HTMLCanvasElement;
    const b = c.getBoundingClientRect();
    return { x: ((e.clientX - b.left) / b.width) * PAD_W, y: ((e.clientY - b.top) / b.height) * PAD_H };
  };
  function padDown(e: React.PointerEvent) {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const p = padPoint(e);
    drawing.current = p;
    const ctx = pad.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
    ctx.fill();
    hasInk.current = true;
  }
  function padMove(e: React.PointerEvent) {
    const last = drawing.current;
    const ctx = pad.current?.getContext("2d");
    if (!last || !ctx) return;
    const p = padPoint(e);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.quadraticCurveTo(last.x, last.y, (last.x + p.x) / 2, (last.y + p.y) / 2);
    ctx.stroke();
    drawing.current = p;
  }
  const padUp = () => (drawing.current = null);
  function clearPad() {
    pad.current?.getContext("2d")?.clearRect(0, 0, PAD_W, PAD_H);
    hasInk.current = false;
  }
  async function useDrawn() {
    if (!pad.current || !hasInk.current) return setError(tr("Draw your signature first."));
    setError("");
    const s = await toSignature(pad.current);
    if (!s) return setError(tr("Draw your signature first."));
    setSig(s);
  }

  // ---------- Uploaded signature ----------
  const renderUpload = useCallback(async () => {
    const bm = uploadImg.current;
    if (!bm) return;
    const scale = Math.min(1, 900 / bm.width);
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(bm.width * scale));
    c.height = Math.max(1, Math.round(bm.height * scale));
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(bm, 0, 0, c.width, c.height);
    const data = ctx.getImageData(0, 0, c.width, c.height);
    if (strength > 0) whiteToTransparent(data.data, strength / 100);
    if (useInk) {
      const n = parseInt(ink.slice(1), 16);
      recolor(data.data, (n >> 16) & 255, (n >> 8) & 255, n & 255);
    }
    ctx.putImageData(data, 0, 0);
    const s = await toSignature(c);
    if (s) setSig(s);
    else setError(tr("No signature was found in this image. Try a darker pen or a plainer background."));
  }, [strength, ink, useInk, tr]);
  useEffect(() => {
    if (mode === "upload" && uploadImg.current) void renderUpload();
  }, [mode, strength, ink, useInk, renderUpload]);

  async function pickSignatureImage(list: File[]) {
    setError("");
    try {
      uploadImg.current?.close();
      uploadImg.current = await createImageBitmap(list[0], { imageOrientation: "from-image" });
      await renderUpload();
    } catch {
      setError(tr("This image could not be read."));
    }
  }

  // ---------- Placement ----------
  function addHere(allPages: boolean) {
    if (!sig) return setError(tr("Create your signature first."));
    const targets = allPages ? pages.map((_, i) => i) : [current];
    const added = targets.map((p) => ({ id: nextId++, page: p, u: 0.55, v: 0.82, w: 0.28 }));
    setPlacements((cur) => [...cur, ...added]);
    setSelected(added.find((a) => a.page === current)?.id ?? added[0].id);
    setDone("");
    setError("");
  }
  const sel = placements.find((p) => p.id === selected) ?? null;
  const here = placements.filter((p) => p.page === current);

  function startDrag(p: Placement, e: React.PointerEvent) {
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const box = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect();
    dragRef.current = { id: p.id, dx: (e.clientX - box.left) / box.width - p.u, dy: (e.clientY - box.top) / box.height - p.v };
    setSelected(p.id);
  }
  function onDrag(e: React.PointerEvent) {
    const d = dragRef.current;
    if (!d || !sig) return;
    const box = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect();
    const fx = (e.clientX - box.left) / box.width - d.dx;
    const fy = (e.clientY - box.top) / box.height - d.dy;
    setPlacements((cur) =>
      cur.map((p) => {
        if (p.id !== d.id) return p;
        const hFrac = (p.w * sig.aspect * box.width) / box.height;
        return { ...p, u: Math.min(1 - p.w, Math.max(0, fx)), v: Math.min(1 - hFrac, Math.max(0, fy)) };
      }),
    );
  }
  const endDrag = () => (dragRef.current = null);

  async function download() {
    if (!bytes || !sig || placements.length === 0) return;
    setBusy(true);
    setError("");
    setDone("");
    try {
      const sizes = new Map<number, { w: number; h: number }>();
      for (const p of placements) {
        if (!sizes.has(p.page)) {
          const vp = pages[p.page].getViewport({ scale: 1 });
          sizes.set(p.page, { w: vp.width, h: vp.height });
        }
      }
      const annotations: ImageAnnotation[] = placements.map((p) => {
        const s = sizes.get(p.page) as { w: number; h: number };
        const w = p.w * s.w;
        return { id: `sig-${p.id}`, kind: "image", page: p.page, u: p.u * s.w, v: p.v * s.h, w, h: w * sig.aspect, mime: "image/png", bytes: sig.bytes };
      });
      const out = await buildEditedPdf(bytes, { pages: pages.map((_, i) => ({ source: i, rotate: 0 })), annotations, fields: [] });
      const check = await checkPdf(out);
      if (!check.valid) throw new Error("invalid");
      downloadBlob(bytesToBlob(out, "application/pdf"), `${fileBaseName(fileName)}-signed.pdf`);
      setDone(tr("Done. The signed PDF was saved ({0}).", formatBytes(out.length)));
    } catch {
      setError(tr("The signed PDF could not be created."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <FileDrop accept="application/pdf,.pdf" multiple={false} onFiles={pickPdf} title={fileName ? tr("Choose a different PDF") : tr("Drop a PDF here")} hint={tr("It never leaves your device.")} buttonLabel={tr("Choose PDF")} />
      {loading && <p className="text-sm text-muted">{tr("Opening the PDF…")}</p>}
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}

      {doc && (
        <>
          <section className="space-y-3 rounded-2xl border border-line p-4" aria-labelledby="sg-make">
            <h3 id="sg-make" className="font-semibold">
              1. {tr("Create your signature")}
            </h3>
            <div className="seg" role="group" aria-label={tr("How to create it")}>
              <button type="button" aria-pressed={mode === "draw"} onClick={() => setMode("draw")}>
                {tr("Draw")}
              </button>
              <button type="button" aria-pressed={mode === "upload"} onClick={() => setMode("upload")}>
                {tr("Upload an image")}
              </button>
            </div>
            {mode === "draw" ? (
              <div className="space-y-3">
                <canvas
                  ref={pad}
                  width={PAD_W}
                  height={PAD_H}
                  className="w-full max-w-xl cursor-crosshair touch-none rounded-xl border border-dashed border-line bg-white"
                  aria-label={tr("Signature pad. Draw with a finger, a pen or the mouse.")}
                  onPointerDown={padDown}
                  onPointerMove={padMove}
                  onPointerUp={padUp}
                  onPointerLeave={padUp}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-muted">{tr("Ink")}:</span>
                  {INKS.map((c) => (
                    <button key={c} type="button" aria-label={c} aria-pressed={ink === c} onClick={() => setInk(c)} className={`h-8 w-8 rounded-full border-2 ${ink === c ? "border-brand" : "border-line"}`} style={{ background: c }} />
                  ))}
                  <button type="button" className="btn btn-sm" onClick={clearPad}>
                    {tr("Clear")}
                  </button>
                  <button type="button" className="btn btn-sm btn-primary" onClick={useDrawn}>
                    {tr("Use this signature")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <FileDrop accept="image/png,image/jpeg,image/webp" multiple={false} onFiles={pickSignatureImage} title={tr("Drop a photo or scan of your signature")} hint={tr("Best on white paper with dark ink.")} buttonLabel={tr("Choose image")} />
                <div className="grid max-w-md gap-3 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="sg-strength">
                      {tr("Remove the paper")}: {strength}%
                    </label>
                    <input id="sg-strength" type="range" min={0} max={100} value={strength} onChange={(e) => setStrength(Number(e.target.value))} className="w-full" />
                  </div>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={useInk} onChange={(e) => setUseInk(e.target.checked)} />
                    {tr("Recolour the ink")}
                  </label>
                  {useInk && (
                    <div className="flex items-center gap-2">
                      {INKS.map((c) => (
                        <button key={c} type="button" aria-label={c} aria-pressed={ink === c} onClick={() => setInk(c)} className={`h-8 w-8 rounded-full border-2 ${ink === c ? "border-brand" : "border-line"}`} style={{ background: c }} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
            {sig && (
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted">{tr("Your signature")}:</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sig.url} alt={tr("Your signature")} className="h-14 max-w-[12rem] rounded-md border border-line bg-white object-contain p-1" />
              </div>
            )}
          </section>

          <section className="space-y-3" aria-labelledby="sg-place">
            <h3 id="sg-place" className="font-semibold">
              2. {tr("Place it on the page")}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="btn btn-sm" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
                ← {tr("Previous")}
              </button>
              <span className="text-sm tabular-nums">{tr("Page {0} of {1}", String(current + 1), String(pages.length))}</span>
              <button type="button" className="btn btn-sm" disabled={current >= pages.length - 1} onClick={() => setCurrent(current + 1)}>
                {tr("Next")} →
              </button>
              <button type="button" className="btn btn-sm btn-primary" disabled={!sig} onClick={() => addHere(false)}>
                {tr("Add signature to this page")}
              </button>
              {pages.length > 1 && (
                <button type="button" className="btn btn-sm" disabled={!sig} onClick={() => addHere(true)}>
                  {tr("Add to every page")}
                </button>
              )}
            </div>
            <div ref={holder} className="w-full overflow-auto rounded-xl border border-line bg-surface-2 p-2">
              <div className="relative mx-auto touch-none select-none" style={{ width: viewWidth, lineHeight: 0 }} onPointerDown={() => setSelected(null)}>
                <PageView page={pages[current]} width={viewWidth} />
                {sig &&
                  here.map((p) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={p.id}
                      src={sig.url}
                      alt={tr("Signature on the page")}
                      draggable={false}
                      className={`absolute cursor-move ${selected === p.id ? "outline outline-2 outline-offset-2 outline-brand" : ""}`}
                      style={{ left: `${p.u * 100}%`, top: `${p.v * 100}%`, width: `${p.w * 100}%`, touchAction: "none" }}
                      onPointerDown={(e) => startDrag(p, e)}
                      onPointerMove={onDrag}
                      onPointerUp={endDrag}
                    />
                  ))}
              </div>
            </div>
            {sel && (
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-sm" htmlFor="sg-size">
                  {tr("Size")}: {Math.round(sel.w * 100)}%
                </label>
                <input id="sg-size" type="range" min={8} max={60} value={Math.round(sel.w * 100)} onChange={(e) => setPlacements((cur) => cur.map((p) => (p.id === sel.id ? { ...p, w: Number(e.target.value) / 100, u: Math.min(p.u, 1 - Number(e.target.value) / 100) } : p)))} />
                <button type="button" className="btn btn-sm" onClick={() => (setPlacements((cur) => cur.filter((p) => p.id !== sel.id)), setSelected(null))}>
                  {tr("Remove this signature")}
                </button>
              </div>
            )}
            <p className="text-sm text-muted">{tr("Drag the signature to where it belongs. {0} placed in total.", String(placements.length))}</p>
          </section>

          <section className="space-y-3" aria-labelledby="sg-save">
            <h3 id="sg-save" className="font-semibold">
              3. {tr("Download")}
            </h3>
            <button type="button" className="btn btn-primary" disabled={busy || !sig || placements.length === 0} onClick={download}>
              {busy ? tr("Working…") : tr("Download signed PDF")}
            </button>
            {done && (
              <p className="text-sm font-medium text-brand" role="status">
                {done}
              </p>
            )}
            <p className="text-sm text-muted">{tr("This adds an image of your signature to the page. It is not a digital certificate signature, so it does not prove who signed or that the file was not changed.")}</p>
          </section>
        </>
      )}
    </div>
  );
}
