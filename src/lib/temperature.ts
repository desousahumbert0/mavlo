/** Temperature conversion. Celsius is the pivot: every scale converts to and from it. */

export type TempUnit = "c" | "f" | "k";

export const tempUnits: { id: TempUnit; label: string; symbol: string }[] = [
  { id: "c", label: "Celsius", symbol: "°C" },
  { id: "f", label: "Fahrenheit", symbol: "°F" },
  { id: "k", label: "Kelvin", symbol: "K" },
];

/** Absolute zero in each scale: no temperature can be lower. */
export const ABSOLUTE_ZERO: Record<TempUnit, number> = { c: -273.15, f: -459.67, k: 0 };

export function toCelsius(value: number, from: TempUnit): number {
  switch (from) {
    case "c":
      return value;
    case "f":
      return ((value - 32) * 5) / 9;
    case "k":
      return value - 273.15;
  }
}

export function fromCelsius(celsius: number, to: TempUnit): number {
  switch (to) {
    case "c":
      return celsius;
    case "f":
      return (celsius * 9) / 5 + 32;
    case "k":
      return celsius + 273.15;
  }
}

export function convertTemperature(value: number, from: TempUnit, to: TempUnit): number {
  if (from === to) return value;
  return fromCelsius(toCelsius(value, from), to);
}

/** True when the value is physically impossible (below absolute zero) in its scale. */
export function belowAbsoluteZero(value: number, unit: TempUnit): boolean {
  return value < ABSOLUTE_ZERO[unit] - 1e-9;
}

/** Compact display: up to 5 significant decimals, trailing zeros trimmed, no "-0". */
export function formatTemperature(value: number): string {
  if (!Number.isFinite(value)) return "–";
  const rounded = Math.abs(value) >= 1e15 ? value : Number(value.toPrecision(10));
  let out = String(rounded);
  if (/e/i.test(out)) out = rounded.toFixed(6).replace(/\.?0+$/, "");
  return out === "-0" ? "0" : out;
}
