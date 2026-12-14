"use client";

import { useTr } from "@/i18n/tr";
import { useState } from "react";
import Stat from "@/components/ui/Stat";
import { BMI_RANGES, LB_PER_KG, bmi, categoryOf, feetInchesToCm, healthyWeightRange, inputProblem, poundsToKg, type BmiCategory } from "@/lib/bmi";
import { formatNumber, parseNumber } from "@/lib/format";

const LABELS: Record<BmiCategory, string> = {
  "underweight-severe": "Severe thinness",
  "underweight-moderate": "Moderate thinness",
  "underweight-mild": "Mild thinness",
  normal: "Healthy weight",
  overweight: "Overweight",
  "obese-1": "Obesity, class I",
  "obese-2": "Obesity, class II",
  "obese-3": "Obesity, class III",
};
const COLORS: Record<BmiCategory, string> = {
  "underweight-severe": "#3b82f6",
  "underweight-moderate": "#60a5fa",
  "underweight-mild": "#93c5fd",
  normal: "#22c55e",
  overweight: "#eab308",
  "obese-1": "#f97316",
  "obese-2": "#ef4444",
  "obese-3": "#b91c1c",
};
const SCALE_MIN = 13;
const SCALE_MAX = 45;
const pos = (v: number) => Math.min(100, Math.max(0, ((v - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100));

export default function BmiCalculator() {
  const tr = useTr();
  const [units, setUnits] = useState<"metric" | "imperial">("metric");
  const [kg, setKg] = useState("70");
  const [cm, setCm] = useState("175");
  const [lb, setLb] = useState("154");
  const [ft, setFt] = useState("5");
  const [inch, setInch] = useState("9");

  const weightKg = units === "metric" ? parseNumber(kg) : (() => { const v = parseNumber(lb); return v === null ? null : poundsToKg(v); })();
  const heightCm = (() => {
    if (units === "metric") return parseNumber(cm);
    const f = parseNumber(ft);
    const i = parseNumber(inch);
    return f === null || i === null ? null : feetInchesToCm(f, i);
  })();
  const problem = inputProblem(weightKg, heightCm);
  const value = problem === null && weightKg !== null && heightCm !== null ? bmi(weightKg, heightCm) : null;
  const category = value === null ? null : categoryOf(value);
  const range = heightCm !== null && heightCm > 0 ? healthyWeightRange(heightCm) : null;
  const fmtW = (k: number) => (units === "metric" ? `${formatNumber(Math.round(k * 10) / 10, 4)} kg` : `${formatNumber(Math.round(k * LB_PER_KG * 10) / 10, 4)} lb`);
  let delta: string | null = null;
  if (value !== null && range && weightKg !== null) {
    if (weightKg < range.minKg) delta = tr("To reach the healthy range you would need about {0} more.", fmtW(range.minKg - weightKg));
    else if (weightKg > range.maxKg) delta = tr("To reach the healthy range you would need about {0} less.", fmtW(weightKg - range.maxKg));
  }

  return (
    <div className="space-y-6">
      <div className="seg" role="group" aria-label={tr("Units")}>
        <button type="button" aria-pressed={units === "metric"} onClick={() => setUnits("metric")}>
          {tr("Metric (kg, cm)")}
        </button>
        <button type="button" aria-pressed={units === "imperial"} onClick={() => setUnits("imperial")}>
          {tr("Imperial (lb, ft, in)")}
        </button>
      </div>

      {units === "metric" ? (
        <div className="grid max-w-md grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="bmi-kg">
              {tr("Weight (kg)")}
            </label>
            <input id="bmi-kg" className="input" inputMode="decimal" value={kg} onChange={(e) => setKg(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="bmi-cm">
              {tr("Height (cm)")}
            </label>
            <input id="bmi-cm" className="input" inputMode="decimal" value={cm} onChange={(e) => setCm(e.target.value)} />
          </div>
        </div>
      ) : (
        <div className="grid max-w-md grid-cols-3 gap-3">
          <div>
            <label className="label" htmlFor="bmi-lb">
              {tr("Weight (lb)")}
            </label>
            <input id="bmi-lb" className="input" inputMode="decimal" value={lb} onChange={(e) => setLb(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="bmi-ft">
              {tr("Height (ft)")}
            </label>
            <input id="bmi-ft" className="input" inputMode="numeric" value={ft} onChange={(e) => setFt(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="bmi-in">
              {tr("Height (in)")}
            </label>
            <input id="bmi-in" className="input" inputMode="decimal" value={inch} onChange={(e) => setInch(e.target.value)} />
          </div>
        </div>
      )}

      {problem && (
        <p className="alert-error" role="alert">
          {problem === "weight" ? tr("Enter a weight between 20 and 500 kg (44 to 1100 lb).") : tr("Enter a height between 100 and 250 cm (3 ft 3 in to 8 ft 2 in).")}
        </p>
      )}

      {value !== null && category && (
        <div className="space-y-4" aria-live="polite">
          <div className="rounded-2xl border border-line bg-surface-2 p-5">
            <p className="text-sm text-muted">{tr("Your BMI")}</p>
            <p className="text-4xl font-extrabold tabular-nums">{formatNumber(Math.round(value * 10) / 10, 4)}</p>
            <p className="mt-1 text-lg font-semibold" style={{ color: COLORS[category] }}>
              {tr(LABELS[category])}
            </p>
          </div>

          <div>
            <div className="relative h-4 w-full overflow-hidden rounded-full" role="img" aria-label={tr("BMI scale with your position marked")}>
              <div className="flex h-full w-full">
                {BMI_RANGES.map((r) => {
                  const from = Math.max(r.min, SCALE_MIN);
                  const to = Math.min(r.max, SCALE_MAX);
                  return <div key={r.id} style={{ width: `${pos(to) - pos(from)}%`, background: COLORS[r.id] }} />;
                })}
              </div>
            </div>
            <div className="relative h-4">
              <span className="absolute -top-1 h-3 w-3 -translate-x-1/2 rotate-45 border-l-2 border-t-2 border-fg bg-surface" style={{ left: `${pos(value)}%` }} aria-hidden="true" />
            </div>
            <ul className="mt-2 grid gap-1 text-xs text-muted sm:grid-cols-2">
              {BMI_RANGES.map((r) => (
                <li key={r.id} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[r.id] }} aria-hidden="true" />
                  <span>
                    {tr(LABELS[r.id])}: {r.max === Infinity ? `≥ ${r.min}` : r.min === 0 ? `< ${r.max}` : `${r.min} – ${r.max}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {range && (
            <dl className="grid gap-3 sm:grid-cols-2">
              <Stat label={tr("Healthy weight range for your height")} value={`${fmtW(range.minKg)} – ${fmtW(range.maxKg)}`} hint={tr("BMI 18.5 to 24.9")} />
              {delta && <Stat label={tr("Difference")} value={delta} />}
            </dl>
          )}
          <p className="text-sm text-muted">{tr("BMI is a screening number for adults. It does not measure body fat, muscle or health, and it is not a diagnosis. Talk to a doctor about your weight.")}</p>
        </div>
      )}
    </div>
  );
}
