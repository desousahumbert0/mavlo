"use client";

import { useTr } from "@/i18n/tr";
import { useEffect, useState, type ReactNode } from "react";
import CopyButton from "@/components/ui/CopyButton";
import { formatNumber, parseNumber } from "@/lib/format";
import { ABSOLUTE_ZERO, belowAbsoluteZero, convertTemperature, formatTemperature, tempUnits, type TempUnit } from "@/lib/temperature";

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-line bg-surface p-4">
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

const REFERENCE: { label: string; c: number }[] = [
  { label: "Absolute zero", c: -273.15 },
  { label: "Water freezes", c: 0 },
  { label: "Room temperature", c: 21 },
  { label: "Human body temperature", c: 37 },
  { label: "Water boils (at sea level)", c: 100 },
];

export default function TemperatureConverter() {
  const tr = useTr();
  const [value, setValue] = useState("100");
  const [from, setFrom] = useState<TempUnit>("c");
  const [to, setTo] = useState<TempUnit>("f");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("from") as TempUnit | null;
    const t = q.get("to") as TempUnit | null;
    const v = q.get("v");
    if (f && tempUnits.some((u) => u.id === f)) setFrom(f);
    if (t && tempUnits.some((u) => u.id === t)) setTo(t);
    if (v && parseNumber(v) !== null) setValue(v);
  }, []);

  const n = parseNumber(value);
  const fromUnit = tempUnits.find((u) => u.id === from) ?? tempUnits[0];
  const toUnit = tempUnits.find((u) => u.id === to) ?? tempUnits[1];
  const result = n === null ? null : convertTemperature(n, from, to);
  const impossible = n !== null && belowAbsoluteZero(n, from);
  const line = n !== null && result !== null ? `${formatNumber(n)} ${fromUnit.symbol} = ${formatTemperature(result)} ${toUnit.symbol}` : "";

  return (
    <div className="grid gap-4">
      <div className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto_1fr]">
        <div>
          <label className="label" htmlFor="tc-value">
            {tr("Value")}
          </label>
          <input id="tc-value" className="input" inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} aria-invalid={n === null} />
        </div>
        <div>
          <label className="label" htmlFor="tc-from">
            {tr("From")}
          </label>
          <select id="tc-from" className="input" value={from} onChange={(e) => setFrom(e.target.value as TempUnit)}>
            {tempUnits.map((u) => (
              <option key={u.id} value={u.id}>
                {tr(u.label)} ({u.symbol})
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="btn"
          aria-label={tr("Swap units")}
          onClick={() => {
            setFrom(to);
            setTo(from);
            if (result !== null) setValue(formatTemperature(result));
          }}
        >
          ⇄
        </button>
        <div>
          <label className="label" htmlFor="tc-to">
            {tr("To")}
          </label>
          <select id="tc-to" className="input" value={to} onChange={(e) => setTo(e.target.value as TempUnit)}>
            {tempUnits.map((u) => (
              <option key={u.id} value={u.id}>
                {tr(u.label)} ({u.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3" aria-live="polite">
        <p className="text-2xl font-bold tabular-nums sm:text-3xl">{line || "–"}</p>
        <CopyButton text={line} />
      </div>
      {impossible && (
        <p className="alert-error" role="alert">
          {tr("That is below absolute zero ({0} {1}), the lowest temperature that exists.", formatTemperature(ABSOLUTE_ZERO[from]), fromUnit.symbol)}
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Card title={tr("In every scale")}>
          <div className="overflow-x-auto"><table className="w-full text-left">
            <tbody>
              {tempUnits.map((u) => (
                <tr key={u.id} className="border-t border-line first:border-t-0">
                  <td className="py-2 pr-3 font-medium">
                    {tr(u.label)} ({u.symbol})
                  </td>
                  <td className="py-2 text-right text-lg tabular-nums">{n === null ? "–" : formatTemperature(convertTemperature(n, from, u.id))}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </Card>
        <Card title={tr("Reference temperatures")}>
          <div className="overflow-x-auto"><table className="w-full text-left">
            <thead>
              <tr className="text-xs text-muted">
                <th className="py-1 pr-3 font-medium">{tr("Reference")}</th>
                <th className="py-1 pr-3 font-medium">°C</th>
                <th className="py-1 pr-3 font-medium">°F</th>
                <th className="py-1 font-medium">K</th>
              </tr>
            </thead>
            <tbody>
              {REFERENCE.map((r) => (
                <tr key={r.label} className="border-t border-line">
                  <td className="py-1.5 pr-3">{tr(r.label)}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{formatTemperature(r.c)}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{formatTemperature(convertTemperature(r.c, "c", "f"))}</td>
                  <td className="py-1.5 tabular-nums">{formatTemperature(convertTemperature(r.c, "c", "k"))}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </Card>
      </div>
    </div>
  );
}
