"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useRef, useState } from "react";
import JsBarcode from "jsbarcode";
import { downloadBlob } from "@/lib/download";
import { checkBarcodeValue, type BarcodeFormat } from "@/lib/barcode";

const FORMATS: { id: BarcodeFormat; label: string; sample: string; hint: string }[] = [
  { id: "CODE128", label: "Code 128", sample: "MAVLO-2026", hint: "Any text: letters, numbers and symbols. The all-purpose barcode." },
  { id: "EAN13", label: "EAN-13", sample: "841234567890", hint: "Retail products outside North America. Enter 12 digits; the check digit is added." },
  { id: "CODE39", label: "Code 39", sample: "MAVLO-2026", hint: "Capital letters, numbers and - . $ / + % — common in industry and logistics." },
  { id: "UPC", label: "UPC-A", sample: "01234567890", hint: "Retail products in the US and Canada. Enter 11 digits; the check digit is added." },
];

export default function BarcodeGenerator() {
  const tr = useTr();
  const [format, setFormat] = useState<BarcodeFormat>("CODE128");
  const [value, setValue] = useState("MAVLO-2026");
  const [barWidth, setBarWidth] = useState(2);
  const [height, setHeight] = useState(80);
  const [showText, setShowText] = useState(true);
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [error, setError] = useState("");
  const svgRef = useRef<SVGSVGElement>(null);

  const current = FORMATS.find((f) => f.id === format) ?? FORMATS[0];
  const check = checkBarcodeValue(format, value);
  const checkKey = check.ok ? `ok:${check.value}` : `err:${check.error}`;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (!check.ok) {
      setError(tr(check.error));
      svg.replaceChildren();
      return;
    }
    try {
      JsBarcode(svg, check.value, {
        format,
        width: barWidth,
        height,
        displayValue: showText,
        background: bg,
        lineColor: fg,
        margin: 12,
        fontSize: 16,
      });
      setError("");
    } catch {
      setError(tr("That value cannot be encoded in this format."));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkKey, format, barWidth, height, showText, fg, bg, tr]);

  function pickFormat(f: BarcodeFormat) {
    setFormat(f);
    setValue(FORMATS.find((x) => x.id === f)?.sample ?? "");
  }

  function serializedSvg(): string | null {
    const svg = svgRef.current;
    if (!svg || !check.ok) return null;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    return new XMLSerializer().serializeToString(clone);
  }

  function downloadSvg() {
    const text = serializedSvg();
    if (!text) return;
    downloadBlob(new Blob([text], { type: "image/svg+xml" }), `barcode-${format.toLowerCase()}.svg`);
  }

  async function downloadPng() {
    const text = serializedSvg();
    if (!text) return;
    const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("render"));
        img.src = url;
      });
      const scale = 3;
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/png"));
      if (blob) downloadBlob(blob, `barcode-${format.toLowerCase()}.png`);
    } catch {
      setError(tr("The PNG could not be created."));
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <span className="label">{tr("Barcode format")}</span>
        <div className="seg flex-wrap" role="group" aria-label={tr("Barcode format")}>
          {FORMATS.map((f) => (
            <button key={f.id} type="button" aria-pressed={format === f.id} onClick={() => pickFormat(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <p className="mt-1 text-xs text-muted">{tr(current.hint)}</p>
      </div>

      <div>
        <label className="label" htmlFor="bc-value">
          {tr("Text or number to encode")}
        </label>
        <input id="bc-value" className="input" value={value} onChange={(e) => setValue(e.target.value)} aria-invalid={!check.ok} />
        {check.ok && check.value !== value.trim() && (
          <p className="mt-1 text-xs text-muted">
            {tr("Encoded as {0} (check digit added).", check.value)}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="label" htmlFor="bc-width">
            {tr("Bar width:")} {barWidth}
          </label>
          <input id="bc-width" type="range" min={1} max={4} step={1} value={barWidth} onChange={(e) => setBarWidth(Number(e.target.value))} className="w-full accent-[rgb(var(--brand))]" />
        </div>
        <div>
          <label className="label" htmlFor="bc-height">
            {tr("Height:")} {height} px
          </label>
          <input id="bc-height" type="range" min={40} max={160} step={10} value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full accent-[rgb(var(--brand))]" />
        </div>
        <div>
          <label className="label" htmlFor="bc-fg">
            {tr("Bar colour")}
          </label>
          <input id="bc-fg" type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="input h-10 p-1" />
        </div>
        <div>
          <label className="label" htmlFor="bc-bg">
            {tr("Background colour")}
          </label>
          <input id="bc-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="input h-10 p-1" />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} />
        {tr("Show the value under the bars")}
      </label>

      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-line p-4" style={{ background: bg }}>
        <svg ref={svgRef} className="mx-auto block max-w-full" role="img" aria-label={tr("Generated barcode")} />
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" disabled={!check.ok} onClick={downloadPng}>
          {tr("Download PNG")}
        </button>
        <button type="button" className="btn" disabled={!check.ok} onClick={downloadSvg}>
          {tr("Download SVG")}
        </button>
      </div>
    </div>
  );
}
