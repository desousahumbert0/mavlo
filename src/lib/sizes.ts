/**
 * Approximate shoe and clothing size equivalences. Real sizes differ between brands, so every result
 * is a guide, not a promise. Shoe sizes are derived from one source of truth, the foot length.
 */
export type Gender = "men" | "women";
export type ShoeSystem = "eu" | "us" | "uk" | "cm";

const round05 = (n: number) => Math.round(n * 2) / 2;
const round1 = (n: number) => Math.round(n * 10) / 10;

export type ShoeSize = { eu: number; us: number; uk: number; cm: number };

/** Men's US size 7 is a 25.0 cm foot and each size adds one barleycorn (0.847 cm). EU follows 1.5 × (foot length + 1.5 cm). */
function fromMenUs(menUs: number, gender: Gender): ShoeSize {
  const cm = 25 + (menUs - 7) * 0.8467;
  const eu = round05(1.5 * (cm + 1.5));
  return gender === "men" ? { eu, us: menUs, uk: menUs - 1, cm: round1(cm) } : { eu, us: menUs + 1.5, uk: menUs - 0.5, cm: round1(cm) };
}

/** Every listed size of one system, e.g. all EU sizes from 35 to 49. */
export function shoeSizes(gender: Gender): ShoeSize[] {
  const out: ShoeSize[] = [];
  const from = gender === "men" ? 5 : 3.5;
  const to = gender === "men" ? 15 : 12.5;
  for (let s = from; s <= to + 1e-9; s += 0.5) out.push(fromMenUs(gender === "men" ? s : s - 1.5, gender));
  return out;
}

/** The nearest listed size to a value in the chosen system. */
export function convertShoe(gender: Gender, system: ShoeSystem, value: number): ShoeSize | null {
  const list = shoeSizes(gender);
  let best: ShoeSize | null = null;
  for (const s of list) if (best === null || Math.abs(s[system] - value) < Math.abs(best[system] - value)) best = s;
  if (!best) return null;
  // Reject values far outside the table instead of snapping them to the end.
  const step = system === "cm" ? 0.5 : system === "eu" ? 1 : 1;
  return Math.abs(best[system] - value) > step ? null : best;
}

export type ClothingRow = { letter: string; eu: number; uk: number; us: number; /** chest or bust in cm, a guide for tops */ cm: number };

export const WOMEN_CLOTHING: ClothingRow[] = [
  { letter: "XXS", eu: 32, uk: 4, us: 0, cm: 78 },
  { letter: "XS", eu: 34, uk: 6, us: 2, cm: 82 },
  { letter: "S", eu: 36, uk: 8, us: 4, cm: 86 },
  { letter: "M", eu: 38, uk: 10, us: 6, cm: 90 },
  { letter: "L", eu: 40, uk: 12, us: 8, cm: 94 },
  { letter: "XL", eu: 42, uk: 14, us: 10, cm: 98 },
  { letter: "XXL", eu: 44, uk: 16, us: 12, cm: 102 },
  { letter: "3XL", eu: 46, uk: 18, us: 14, cm: 106 },
  { letter: "4XL", eu: 48, uk: 20, us: 16, cm: 110 },
];

/** Men's tops: US and UK sizes are the chest in inches, EU is the jacket size. */
export const MEN_CLOTHING: ClothingRow[] = [
  { letter: "XS", eu: 44, uk: 34, us: 34, cm: 86 },
  { letter: "S", eu: 46, uk: 36, us: 36, cm: 91 },
  { letter: "M", eu: 50, uk: 38, us: 38, cm: 96 },
  { letter: "L", eu: 52, uk: 40, us: 40, cm: 101 },
  { letter: "XL", eu: 54, uk: 42, us: 42, cm: 107 },
  { letter: "XXL", eu: 56, uk: 44, us: 44, cm: 112 },
  { letter: "3XL", eu: 58, uk: 46, us: 46, cm: 117 },
  { letter: "4XL", eu: 60, uk: 48, us: 48, cm: 122 },
];

export type ClothingSystem = "letter" | "eu" | "uk" | "us";

export function clothingTable(gender: Gender): ClothingRow[] {
  return gender === "women" ? WOMEN_CLOTHING : MEN_CLOTHING;
}

export function convertClothing(gender: Gender, system: ClothingSystem, value: string | number): ClothingRow | null {
  const table = clothingTable(gender);
  if (system === "letter") return table.find((r) => r.letter === String(value)) ?? null;
  return table.find((r) => r[system] === Number(value)) ?? null;
}
