/** Body mass index (BMI) with the adult categories of the World Health Organization. */
export type BmiCategory = "underweight-severe" | "underweight-moderate" | "underweight-mild" | "normal" | "overweight" | "obese-1" | "obese-2" | "obese-3";

export const BMI_RANGES: { id: BmiCategory; min: number; max: number }[] = [
  { id: "underweight-severe", min: 0, max: 16 },
  { id: "underweight-moderate", min: 16, max: 17 },
  { id: "underweight-mild", min: 17, max: 18.5 },
  { id: "normal", min: 18.5, max: 25 },
  { id: "overweight", min: 25, max: 30 },
  { id: "obese-1", min: 30, max: 35 },
  { id: "obese-2", min: 35, max: 40 },
  { id: "obese-3", min: 40, max: Infinity },
];

export const LB_PER_KG = 2.2046226218;
export const CM_PER_INCH = 2.54;

/** BMI = kg / m². Returns null for values that make no sense. */
export function bmi(kg: number, cm: number): number | null {
  if (!(kg > 0) || !(cm > 0)) return null;
  const m = cm / 100;
  return kg / (m * m);
}

export const poundsToKg = (lb: number) => lb / LB_PER_KG;
export const feetInchesToCm = (ft: number, inch: number) => (ft * 12 + inch) * CM_PER_INCH;

export function categoryOf(value: number): BmiCategory {
  for (const r of BMI_RANGES) if (value < r.max) return r.id;
  return "obese-3";
}

/** Weights (kg) that give a BMI of 18.5 and of 24.9 at this height. */
export function healthyWeightRange(cm: number): { minKg: number; maxKg: number } {
  const m = cm / 100;
  return { minKg: 18.5 * m * m, maxKg: 24.9 * m * m };
}

/** Plausible adult input limits, so a typo does not produce a nonsense result. */
export function inputProblem(kg: number | null, cm: number | null): "weight" | "height" | null {
  if (kg === null || !(kg >= 20 && kg <= 500)) return "weight";
  if (cm === null || !(cm >= 100 && cm <= 250)) return "height";
  return null;
}
