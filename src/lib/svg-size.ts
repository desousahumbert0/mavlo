/** Reads the intrinsic size of an SVG document from its text: width/height attributes first, then the viewBox. */

export type SvgSize = { width: number; height: number };

function lengthToPx(raw: string | null): number | null {
  if (!raw) return null;
  const m = raw.trim().match(/^([0-9]*\.?[0-9]+)\s*(px|pt|pc|mm|cm|in)?$/i);
  if (!m) return null; // percentages and other relative units carry no intrinsic size
  const n = Number(m[1]);
  if (!Number.isFinite(n) || n <= 0) return null;
  const round = (x: number) => Math.round(x * 1000) / 1000;
  switch ((m[2] ?? "px").toLowerCase()) {
    case "pt":
      return round((n * 96) / 72);
    case "pc":
      return round(n * 16);
    case "mm":
      return round((n * 96) / 25.4);
    case "cm":
      return round((n * 96) / 2.54);
    case "in":
      return round(n * 96);
    default:
      return n;
  }
}

export function svgIntrinsicSize(svgText: string): SvgSize | null {
  const open = svgText.match(/<svg\b[^>]*>/i);
  if (!open) return null;
  const tag = open[0];
  const attr = (name: string) => tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i"))?.[1] ?? tag.match(new RegExp(`${name}\\s*=\\s*'([^']*)'`, "i"))?.[1] ?? null;
  const w = lengthToPx(attr("width"));
  const h = lengthToPx(attr("height"));
  if (w && h) return { width: w, height: h };
  const vb = attr("viewBox");
  if (vb) {
    const parts = vb.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts.every((n) => Number.isFinite(n)) && parts[2] > 0 && parts[3] > 0) {
      if (w) return { width: w, height: (w * parts[3]) / parts[2] };
      if (h) return { width: (h * parts[2]) / parts[3], height: h };
      return { width: parts[2], height: parts[3] };
    }
  }
  if (w && h) return { width: w, height: h };
  return null;
}
