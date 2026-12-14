/** Geometry for placing a watermark. All numbers are pixels unless stated. */
export type Position = "tl" | "tc" | "tr" | "ml" | "mc" | "mr" | "bl" | "bc" | "br";
export const POSITIONS: Position[] = ["tl", "tc", "tr", "ml", "mc", "mr", "bl", "bc", "br"];

/** Top-left corner of a box of size (w, h) placed at one of nine positions inside an image, with a margin. */
export function placeBox(pos: Position, imgW: number, imgH: number, w: number, h: number, margin: number): { x: number; y: number } {
  const col = pos[1] === "l" ? 0 : pos[1] === "c" ? 1 : 2;
  const row = pos[0] === "t" ? 0 : pos[0] === "m" ? 1 : 2;
  const x = col === 0 ? margin : col === 1 ? (imgW - w) / 2 : imgW - w - margin;
  const y = row === 0 ? margin : row === 1 ? (imgH - h) / 2 : imgH - h - margin;
  return { x, y };
}

/** Centres of a repeating grid of marks that covers the whole image (the pattern is turned later by the caller). */
export function tileCenters(imgW: number, imgH: number, w: number, h: number, gapX: number, gapY: number): { x: number; y: number }[] {
  const diag = Math.hypot(imgW, imgH);
  const stepX = Math.max(1, w + gapX);
  const stepY = Math.max(1, h + gapY);
  const out: { x: number; y: number }[] = [];
  let row = 0;
  for (let y = -diag / 2; y <= diag / 2 + stepY; y += stepY, row++) {
    const shift = row % 2 === 0 ? 0 : stepX / 2;
    for (let x = -diag / 2 - shift; x <= diag / 2 + stepX; x += stepX) out.push({ x: imgW / 2 + x + shift, y: imgH / 2 + y });
  }
  return out;
}

/** Font size in pixels so that the watermark is `percent` of the image's shorter side tall. */
export const fontSizeFor = (imgW: number, imgH: number, percent: number): number => Math.max(8, Math.round((Math.min(imgW, imgH) * percent) / 100));
