/** Pixel helpers for the signature maker. Pure functions on RGBA data, so they can be tested without a browser. */
export type Box = { x: number; y: number; w: number; h: number };

/** Smallest box containing every pixel that is not almost transparent. Null when the picture is empty. */
export function inkBounds(data: ArrayLike<number>, width: number, height: number, minAlpha = 12): Box | null {
  let x0 = width;
  let y0 = height;
  let x1 = -1;
  let y1 = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] >= minAlpha) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/**
 * Makes light pixels transparent and keeps the ink, so a photo of a signature on white paper can be placed over a document.
 * `strength` 0..1: how much of the light range is removed. Pixels keep their own colour, only the alpha changes.
 */
export function whiteToTransparent(data: Uint8ClampedArray, strength = 0.6): void {
  const cut = 255 - 90 * strength - 60; // luminance above this is paper
  const soft = 70;
  for (let i = 0; i < data.length; i += 4) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const a = lum >= cut + soft ? 0 : lum <= cut ? 255 : Math.round(255 * (1 - (lum - cut) / soft));
    data[i + 3] = Math.min(data[i + 3], a);
  }
}

/** Recolours all visible pixels to one ink colour, keeping their transparency. */
export function recolor(data: Uint8ClampedArray, r: number, g: number, b: number): void {
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 0) {
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
    }
  }
}
