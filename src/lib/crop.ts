/** Pure geometry for the image cropper. All numbers are in image pixels. */
export type Rect = { x: number; y: number; w: number; h: number };
export type Handle = "nw" | "ne" | "sw" | "se";

/** Ratio as width / height, or null for free-form cropping. */
export type RatioId = "free" | "1:1" | "4:5" | "5:4" | "3:4" | "4:3" | "3:2" | "2:3" | "16:9" | "9:16" | "21:9";
export const RATIOS: { id: RatioId; value: number | null }[] = [
  { id: "free", value: null },
  { id: "1:1", value: 1 },
  { id: "4:5", value: 4 / 5 },
  { id: "5:4", value: 5 / 4 },
  { id: "3:4", value: 3 / 4 },
  { id: "4:3", value: 4 / 3 },
  { id: "3:2", value: 3 / 2 },
  { id: "2:3", value: 2 / 3 },
  { id: "16:9", value: 16 / 9 },
  { id: "9:16", value: 9 / 16 },
  { id: "21:9", value: 21 / 9 },
];
export const ratioValue = (id: RatioId): number | null => RATIOS.find((r) => r.id === id)?.value ?? null;

export const MIN_SIDE = 16;

/** The largest centred rectangle with the given ratio (or the whole image if free). */
export function fitRect(imgW: number, imgH: number, ratio: number | null): Rect {
  if (ratio === null) return { x: 0, y: 0, w: imgW, h: imgH };
  let w = imgW;
  let h = w / ratio;
  if (h > imgH) {
    h = imgH;
    w = h * ratio;
  }
  return { x: (imgW - w) / 2, y: (imgH - h) / 2, w, h };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Moves a rectangle, keeping it inside the image. */
export function moveRect(r: Rect, dx: number, dy: number, imgW: number, imgH: number): Rect {
  return { ...r, x: clamp(r.x + dx, 0, imgW - r.w), y: clamp(r.y + dy, 0, imgH - r.h) };
}

/** Drags a corner to (px, py). The opposite corner stays fixed. With a ratio, the size follows the ratio. */
export function resizeRect(r: Rect, handle: Handle, px: number, py: number, imgW: number, imgH: number, ratio: number | null): Rect {
  const ax = handle === "nw" || handle === "sw" ? r.x + r.w : r.x; // anchor (fixed corner)
  const ay = handle === "nw" || handle === "ne" ? r.y + r.h : r.y;
  const sx = handle === "nw" || handle === "sw" ? -1 : 1; // direction the dragged corner moves away from the anchor
  const sy = handle === "nw" || handle === "ne" ? -1 : 1;
  const maxW = sx > 0 ? imgW - ax : ax;
  const maxH = sy > 0 ? imgH - ay : ay;
  let w = clamp((px - ax) * sx, MIN_SIDE, maxW);
  let h = clamp((py - ay) * sy, MIN_SIDE, maxH);
  if (ratio !== null) {
    // Keep the ratio: use whichever dimension the pointer asked for more, then shrink to fit the limits.
    if (w / ratio >= h) h = w / ratio;
    else w = h * ratio;
    const k = Math.min(1, maxW / w, maxH / h);
    w *= k;
    h *= k;
    if (w < MIN_SIDE || h < MIN_SIDE) {
      const up = Math.max(MIN_SIDE / w, MIN_SIDE / h);
      w *= up;
      h *= up;
    }
  }
  return { x: sx > 0 ? ax : ax - w, y: sy > 0 ? ay : ay - h, w, h };
}

export const roundRect = (r: Rect): Rect => ({ x: Math.round(r.x), y: Math.round(r.y), w: Math.max(1, Math.round(r.w)), h: Math.max(1, Math.round(r.h)) });

export type Turn = 0 | 90 | 180 | 270;
/** Size of the image after turning it. */
export const turnedSize = (w: number, h: number, turn: Turn) => (turn % 180 === 0 ? { w, h } : { w: h, h: w });
