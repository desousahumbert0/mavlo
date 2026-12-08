"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useState } from "react";
import CopyButton from "@/components/ui/CopyButton";
import FileDrop from "@/components/ui/FileDrop";
import { classifyQr } from "@/lib/qr-content";

type NativeDetector = { detect(image: ImageBitmap): Promise<{ rawValue: string }[]> };
type NativeCtor = new (opts?: { formats: string[] }) => NativeDetector;

async function readQr(file: File): Promise<string[]> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  try {
    const Native = (window as unknown as { BarcodeDetector?: NativeCtor }).BarcodeDetector;
    if (Native) {
      try {
        const found = await new Native({ formats: ["qr_code"] }).detect(bitmap);
        const values = [...new Set(found.map((f) => f.rawValue).filter(Boolean))];
        if (values.length > 0) return values;
      } catch {
        /* the native detector is unavailable or failed: use the fallback */
      }
    }
    const jsQR = (await import("jsqr")).default;
    for (const factor of [1, 0.5, 0.25]) {
      let w = Math.max(1, Math.round(bitmap.width * factor));
      let h = Math.max(1, Math.round(bitmap.height * factor));
      const longest = Math.max(w, h);
      if (longest > 2200) {
        w = Math.round((w * 2200) / longest);
        h = Math.round((h * 2200) / longest);
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) continue;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(bitmap, 0, 0, w, h);
      const code = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "attemptBoth" });
      if (code && code.data) return [code.data];
    }
    return [];
  } finally {
    bitmap.close();
  }
}

export default function QrCodeScanner() {
  const tr = useTr();
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<string[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => () => (preview ? URL.revokeObjectURL(preview) : undefined), [preview]);

  async function scan(list: File[]) {
    const file = list[0];
    setError("");
    setResults(null);
    if (!/^image\//.test(file.type)) return setError(tr("Please choose an image file (JPG, PNG, WebP…)."));
    setPreview(URL.createObjectURL(file));
    setBusy(true);
    try {
      setResults(await readQr(file));
    } catch {
      setError(tr("This image could not be read. It may be damaged or in a format your browser cannot open."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <FileDrop accept="image/*" multiple={false} onFiles={scan} title={preview ? tr("Scan another image") : tr("Drop an image with a QR code")} hint={tr("A photo or screenshot. It is read on your device.")} buttonLabel={tr("Choose image")} />
      {error && (
        <p className="alert-error" role="alert">
          {tr(error)}
        </p>
      )}
      {preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt={tr("The image you chose")} className="max-h-64 max-w-full rounded-lg border border-line bg-white object-contain" />
      )}
      <div aria-live="polite" className="space-y-4">
        {busy && <p className="text-muted">{tr("Looking for QR codes…")}</p>}
        {results && results.length === 0 && !busy && (
          <p className="alert-error" role="alert">
            {tr("No QR code was found. Try a sharper or larger picture, crop closer to the code or photograph it straight on in good light.")}
          </p>
        )}
        {results?.map((text, i) => {
          const c = classifyQr(text);
          return (
            <section key={`${i}-${text.slice(0, 20)}`} className="space-y-3 rounded-xl border border-brand/40 bg-brand/5 p-4">
              <h3 className="font-semibold">
                {results.length > 1 ? tr("Code {0}: ", i + 1) : ""}
                {tr(c.label)}
              </h3>
              <dl className="space-y-2 text-sm">
                {c.fields.map((f) => (
                  <div key={f.name}>
                    <dt className="text-xs text-muted">{tr(f.name)}</dt>
                    <dd className="break-all font-medium">{f.value || "—"}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-2">
                <CopyButton text={text} label={tr("Copy full text")} />
                {c.safeLink && (
                  <button type="button" className="btn btn-sm" onClick={() => window.open(c.safeLink, "_blank", "noopener,noreferrer")}>
                    {tr("Open link")}
                  </button>
                )}
              </div>
              {c.safeLink && <p className="text-xs text-muted">{tr("Nothing was opened. Check the address above and only open links you trust.")}</p>}
            </section>
          );
        })}
      </div>
    </div>
  );
}
