/** Time formatting and parsing for the timer and stopwatch. */
const pad = (n: number, w = 2) => String(Math.floor(n)).padStart(w, "0");

/** "01:05:09" for a duration; with `centis` adds ".42". Negative values are shown as zero. */
export function formatClock(ms: number, centis = false): string {
  const total = Math.max(0, ms);
  const sec = Math.floor(total / 1000);
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const base = h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  return centis ? `${base}.${pad(Math.floor((total % 1000) / 10))}` : base;
}

/** Milliseconds from hours, minutes and seconds fields; null if any is not a whole number of zero or more. */
export function toMillis(hours: string, minutes: string, seconds: string): number | null {
  const parts = [hours, minutes, seconds].map((v) => (v.trim() === "" ? 0 : Number(v)));
  if (parts.some((n) => !Number.isInteger(n) || n < 0)) return null;
  const ms = ((parts[0] * 60 + parts[1]) * 60 + parts[2]) * 1000;
  return ms > 0 && ms <= 99 * 3600 * 1000 ? ms : null;
}

/** Splits milliseconds into the three input fields. */
export function fromMillis(ms: number): { h: string; m: string; s: string } {
  const sec = Math.round(ms / 1000);
  return { h: String(Math.floor(sec / 3600)), m: String(Math.floor((sec % 3600) / 60)), s: String(sec % 60) };
}

/** Time left given the moment the timer ends. */
export const remaining = (endAt: number, now: number): number => Math.max(0, endAt - now);
