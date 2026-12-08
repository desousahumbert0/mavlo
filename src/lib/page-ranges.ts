/** Page range parsing for PDF tools. Pages are 1-based for people and 0-based for code. */
export type PageRange = { from: number; to: number };
export type RangesResult = { ok: true; ranges: PageRange[] } | { ok: false; error: string };

/** Parses "1-3, 5, 8-end". Ranges keep the order they were typed in. */
export function parseRanges(spec: string, pageCount: number): RangesResult {
  const parts = spec
    .split(/[,;\n]+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return { ok: false, error: "Enter at least one page or range, for example 1-3, 5." };
  const num = (s: string): number | null => {
    const t = s.trim().toLowerCase();
    if (t === "end" || t === "last") return pageCount;
    return /^\d+$/.test(t) ? Number(t) : null;
  };
  const ranges: PageRange[] = [];
  for (const part of parts) {
    const m = /^([^-–]+)\s*[-–]\s*([^-–]+)$/.exec(part);
    const from = m ? num(m[1]) : num(part);
    const to = m ? num(m[2]) : from;
    if (from === null || to === null) return { ok: false, error: `“${part}” is not a page number or range. Use numbers like 3 or 2-6.` };
    if (from < 1 || to < 1) return { ok: false, error: "Page numbers start at 1." };
    if (from > pageCount || to > pageCount) return { ok: false, error: `“${part}” is outside this document, which has ${pageCount} ${pageCount === 1 ? "page" : "pages"}.` };
    if (from > to) return { ok: false, error: `“${part}” goes backwards. Write the lower page number first.` };
    ranges.push({ from, to });
  }
  return { ok: true, ranges };
}

/** Zero-based page indices in typed order, with repeats removed. */
export function rangesToIndices(ranges: PageRange[]): number[] {
  const seen = new Set<number>();
  const out: number[] = [];
  for (const r of ranges) for (let p = r.from; p <= r.to; p++) if (!seen.has(p)) (seen.add(p), out.push(p - 1));
  return out;
}

export function everyN(pageCount: number, n: number): PageRange[] {
  const size = Math.max(1, Math.floor(n));
  const out: PageRange[] = [];
  for (let p = 1; p <= pageCount; p += size) out.push({ from: p, to: Math.min(pageCount, p + size - 1) });
  return out;
}

export const rangeLabel = (r: PageRange): string => (r.from === r.to ? `${r.from}` : `${r.from}-${r.to}`);
