/**
 * Roman numeral conversion for the standard range 1 to 3999.
 * Only canonical (standard) forms are accepted: I, X, C and M repeat at most
 * three times, V, L and D never repeat, and the only subtractive pairs are
 * IV, IX, XL, XC, CD and CM.
 */

const TABLE: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export const ROMAN_SYMBOLS: { symbol: string; value: number }[] = [
  { symbol: "I", value: 1 },
  { symbol: "V", value: 5 },
  { symbol: "X", value: 10 },
  { symbol: "L", value: 50 },
  { symbol: "C", value: 100 },
  { symbol: "D", value: 500 },
  { symbol: "M", value: 1000 },
];

export const ROMAN_SUBTRACTIVE: { symbol: string; value: number }[] = [
  { symbol: "IV", value: 4 },
  { symbol: "IX", value: 9 },
  { symbol: "XL", value: 40 },
  { symbol: "XC", value: 90 },
  { symbol: "CD", value: 400 },
  { symbol: "CM", value: 900 },
];

/** Converts an integer from 1 to 3999 to its canonical Roman numeral. Returns null outside that range. */
export function toRoman(n: number): string | null {
  if (!Number.isInteger(n) || n < 1 || n > 3999) return null;
  let rest = n;
  let out = "";
  for (const [value, symbol] of TABLE) {
    while (rest >= value) {
      out += symbol;
      rest -= value;
    }
  }
  return out;
}

const CANONICAL = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

const VALUES: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

/**
 * Converts a Roman numeral to its number. Case-insensitive. Returns null when the
 * input is not a canonical numeral (IIII, IC, VX, VV and friends are rejected).
 */
export function fromRoman(input: string): number | null {
  const s = input.trim().toUpperCase();
  if (!s || !CANONICAL.test(s)) return null;
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = VALUES[s[i]];
    const next = VALUES[s[i + 1]] ?? 0;
    total += cur < next ? -cur : cur;
  }
  // Round-trip guard: the parsed value must convert back to exactly the same string.
  return toRoman(total) === s ? total : null;
}

/** True when the input contains only Roman symbols (even if not in canonical order). */
export function hasOnlyRomanSymbols(input: string): boolean {
  return /^[IVXLCDM]+$/i.test(input.trim());
}
