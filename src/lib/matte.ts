/** Pixel helpers for cutting a person out of a photo from a segmentation mask. Pure functions, no browser needed. */

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Sharpens a soft mask. Values below `low` become 0, above `high` become 255 and values in between ease smoothly,
 * which removes the grey halo of a raw mask while keeping a soft edge. `data` is RGBA; only alpha is changed.
 */
export function refineMask(data: Uint8ClampedArray, low: number, high: number): void {
  const lo = Math.min(Math.max(low, 0), 1) * 255;
  const hi = Math.max(Math.min(high, 1), 0) * 255;
  const span = Math.max(1, hi - lo);
  for (let i = 3; i < data.length; i += 4) {
    const t = (data[i] - lo) / span;
    data[i] = t <= 0 ? 0 : t >= 1 ? 255 : Math.round(smooth(t) * 255);
  }
}

/** Reads the mask alpha from RGBA data, whichever channel the engine used (alpha, or red when alpha is flat). */
export function maskFromImageData(data: Uint8ClampedArray): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data.length);
  let alphaVaries = false;
  for (let i = 3; i < data.length; i += 4) if (data[i] !== data[3]) { alphaVaries = true; break; }
  for (let i = 0; i < data.length; i += 4) {
    out[i + 3] = alphaVaries ? data[i + 3] : data[i];
  }
  return out;
}

/** Multiplies the alpha of the photo by the mask, producing the cut-out. Both are RGBA arrays of equal size. */
export function applyMask(photo: Uint8ClampedArray, mask: Uint8ClampedArray): void {
  for (let i = 3; i < photo.length; i += 4) photo[i] = Math.round((photo[i] * mask[i]) / 255);
}

/** Blends the cut-out over a solid colour so the result has no transparency. */
export function flattenOn(data: Uint8ClampedArray, r: number, g: number, b: number): void {
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3] / 255;
    data[i] = Math.round(data[i] * a + r * (1 - a));
    data[i + 1] = Math.round(data[i + 1] * a + g * (1 - a));
    data[i + 2] = Math.round(data[i + 2] * a + b * (1 - a));
    data[i + 3] = 255;
  }
}
