/** Layout maths for the photo collage. Pure functions, in pixels. */
export type Rect = { x: number; y: number; w: number; h: number };

export const COLLAGE_RATIOS = [
  { id: "1:1", w: 1, h: 1 },
  { id: "4:5", w: 4, h: 5 },
  { id: "9:16", w: 9, h: 16 },
  { id: "3:2", w: 3, h: 2 },
  { id: "16:9", w: 16, h: 9 },
] as const;

/** Rectangles of a rows × cols grid inside a canvas, with an outer padding and a gap between cells. Row-major order. */
export function gridCells(cols: number, rows: number, width: number, height: number, gap: number, pad: number): Rect[] {
  const cw = (width - 2 * pad - gap * (cols - 1)) / cols;
  const ch = (height - 2 * pad - gap * (rows - 1)) / rows;
  const cells: Rect[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push({ x: pad + c * (cw + gap), y: pad + r * (ch + gap), w: cw, h: ch });
  return cells;
}

/** The part of a picture (sx, sy, sw, sh) that fills a cell completely without stretching ("cover"), centred and shifted by the focus (0..1). */
export function coverCrop(srcW: number, srcH: number, cellW: number, cellH: number, focusX = 0.5, focusY = 0.5): Rect {
  const scale = Math.max(cellW / srcW, cellH / srcH);
  const sw = cellW / scale;
  const sh = cellH / scale;
  return { x: (srcW - sw) * Math.min(1, Math.max(0, focusX)), y: (srcH - sh) * Math.min(1, Math.max(0, focusY)), w: sw, h: sh };
}

/** Canvas size for a ratio and a width. */
export function canvasSize(ratioW: number, ratioH: number, width: number): { width: number; height: number } {
  return { width, height: Math.round((width * ratioH) / ratioW) };
}
