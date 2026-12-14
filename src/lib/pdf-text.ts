/**
 * Turns the positioned text pieces that pdf.js extracts from a page into headings, paragraphs and
 * bullets. It reads text, not pictures: tables come out as lines of text, images are not copied, and
 * pages with several columns can mix their lines. That is the honest limit of converting without a server.
 */
export type TextItem = { str: string; /** left edge in points */ x: number; /** baseline in points, growing upwards */ y: number; width: number; /** font size in points */ size: number };
export type BlockKind = "heading1" | "heading2" | "heading3" | "paragraph" | "bullet";
export type Block = { kind: BlockKind; text: string };

type Line = { text: string; x: number; right: number; y: number; size: number };

const BULLET = /^([•▪◦●○■□·‣⁃*]|[-–—])\s+/;
const median = (v: number[]): number => {
  if (v.length === 0) return 0;
  const s = [...v].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

/** The most common font size of the whole document, used to decide what counts as a heading. */
export function bodySizeOf(pages: TextItem[][]): number {
  const weight = new Map<number, number>();
  for (const p of pages)
    for (const it of p) {
      const key = Math.round(it.size * 2) / 2;
      weight.set(key, (weight.get(key) ?? 0) + it.str.length);
    }
  let best = 0;
  let bestW = -1;
  for (const [k, w] of weight) if (w > bestW) ((best = k), (bestW = w));
  return best || 11;
}

export function groupLines(items: TextItem[]): Line[] {
  const real = items.filter((i) => i.str.trim() !== "" || i.str === " ").map((i) => ({ ...i, size: i.size > 0 ? i.size : 10 }));
  real.sort((a, b) => b.y - a.y || a.x - b.x);
  const lines: { y: number; items: TextItem[] }[] = [];
  for (const it of real) {
    const line = lines.find((l) => Math.abs(l.y - it.y) <= 0.45 * Math.max(it.size, 1));
    if (line) line.items.push(it);
    else lines.push({ y: it.y, items: [it] });
  }
  lines.sort((a, b) => b.y - a.y);
  return lines
    .map((l) => {
      const row = l.items.sort((a, b) => a.x - b.x);
      let text = "";
      let prevEnd = -Infinity;
      for (const it of row) {
        const gap = it.x - prevEnd;
        if (text !== "" && gap > 0.18 * it.size && !text.endsWith(" ") && !it.str.startsWith(" ")) text += " ";
        text += it.str;
        prevEnd = Math.max(prevEnd, it.x + it.width);
      }
      const last = row[row.length - 1];
      return { text: text.replace(/\s+/g, " ").trim(), x: row[0].x, right: last.x + last.width, y: l.y, size: Math.max(...row.map((i) => i.size)) };
    })
    .filter((l) => l.text !== "");
}

function headingKind(size: number, body: number, text: string): BlockKind | null {
  if (text.length > 140) return null;
  if (size >= body * 1.6) return "heading1";
  if (size >= body * 1.3) return "heading2";
  if (size >= body * 1.15) return "heading3";
  return null;
}

function join(prev: string, next: string): string {
  if (/[A-Za-zÀ-ÿ]-$/.test(prev) && /^[a-zà-ÿ]/.test(next)) return prev.slice(0, -1) + next;
  return `${prev} ${next}`;
}

/** Builds the blocks of one page. `body` is the usual font size of the document. */
export function pageToBlocks(items: TextItem[], body: number): Block[] {
  const lines = groupLines(items);
  if (lines.length === 0) return [];
  const maxRight = Math.max(...lines.map((l) => l.right));
  const minX = median(lines.map((l) => l.x));
  const blocks: Block[] = [];
  let open: { kind: BlockKind; text: string; last: Line } | null = null;
  const flush = () => {
    if (open) blocks.push({ kind: open.kind, text: open.text });
    open = null;
  };
  for (const line of lines) {
    const head = headingKind(line.size, body, line.text);
    const bullet = BULLET.exec(line.text);
    if (head) {
      if (open && open.kind === head && Math.abs(open.last.size - line.size) < 0.5 && open.last.y - line.y < 1.6 * line.size) open.text = join(open.text, line.text);
      else {
        flush();
        open = { kind: head, text: line.text, last: line };
      }
      if (open) open.last = line;
      continue;
    }
    if (bullet) {
      flush();
      open = { kind: "bullet", text: line.text.slice(bullet[0].length), last: line };
      continue;
    }
    if (open && (open.kind === "paragraph" || open.kind === "bullet")) {
      const gap = open.last.y - line.y;
      const sameSize = Math.abs(open.last.size - line.size) <= 0.15 * open.last.size;
      const prevShort = open.last.right < maxRight - 0.25 * (maxRight - minX) && /[.:!?]$/.test(open.text);
      const indented = open.kind === "paragraph" && line.x > minX + 1.2 * line.size && line.x - open.last.x > 1.2 * line.size;
      if (gap <= 1.7 * Math.max(open.last.size, line.size) && sameSize && !prevShort && !indented) {
        open.text = join(open.text, line.text);
        open.last = line;
        continue;
      }
    }
    flush();
    open = { kind: "paragraph", text: line.text, last: line };
  }
  flush();
  return blocks;
}

/** True when a page has no usable text, which usually means a scanned page. */
export const pageHasText = (items: TextItem[]): boolean => items.some((i) => i.str.trim().length > 0);
