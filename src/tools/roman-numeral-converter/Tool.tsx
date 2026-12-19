"use client";

import { useTr } from "@/i18n/tr";
import { useState, type ReactNode } from "react";
import { ROMAN_SUBTRACTIVE, ROMAN_SYMBOLS, fromRoman, hasOnlyRomanSymbols, toRoman } from "@/lib/roman";

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-line bg-surface p-4">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function CopyButton({ text }: { text: string }) {
  const tr = useTr();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-sm"
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard needs permission; the result stays selectable on screen */
        }
      }}
    >
      {copied ? tr("Copied") : tr("Copy")}
    </button>
  );
}

export default function RomanNumeralConverter() {
  const tr = useTr();
  const [num, setNum] = useState("2026");
  const [roman, setRoman] = useState("MCMXCIV");

  const parsed = num.trim() === "" ? null : Number(num);
  const romanOut = parsed !== null && Number.isFinite(parsed) ? toRoman(parsed) : null;
  const numError = num.trim() !== "" && romanOut === null ? tr("Enter a whole number between 1 and 3999.") : null;

  const romanClean = roman.trim().toUpperCase();
  const numOut = romanClean === "" ? null : fromRoman(romanClean);
  const romanError =
    romanClean !== "" && numOut === null
      ? hasOnlyRomanSymbols(romanClean)
        ? tr("That is not a standard Roman numeral. Check the order of the symbols: forms like IIII, IC or VX are not valid.")
        : tr("Use only the symbols I, V, X, L, C, D and M.")
      : null;

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Card title={tr("Number to Roman numerals")}>
          <label className="label" htmlFor="rn-num">
            {tr("Number (1 to 3999)")}
          </label>
          <input
            id="rn-num"
            className="input"
            inputMode="numeric"
            placeholder="2026"
            value={num}
            onChange={(e) => setNum(e.target.value)}
          />
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-3xl font-bold tracking-wide" aria-live="polite">
              {romanOut ?? "–"}
            </p>
            <CopyButton text={romanOut ?? ""} />
          </div>
          {numError ? <p className="mt-2 text-sm text-red-500">{numError}</p> : null}
        </Card>

        <Card title={tr("Roman numerals to number")}>
          <label className="label" htmlFor="rn-roman">
            {tr("Roman numeral")}
          </label>
          <input
            id="rn-roman"
            className="input uppercase"
            placeholder="MCMXCIV"
            autoCapitalize="characters"
            value={roman}
            onChange={(e) => setRoman(e.target.value)}
          />
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-3xl font-bold tabular-nums" aria-live="polite">
              {numOut ?? "–"}
            </p>
            <CopyButton text={numOut !== null ? String(numOut) : ""} />
          </div>
          {romanError ? <p className="mt-2 text-sm text-red-500">{romanError}</p> : null}
        </Card>
      </div>

      <Card title={tr("Symbol values")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-muted">
                <th className="py-1 pr-3 font-medium">{tr("Symbol")}</th>
                <th className="py-1 font-medium">{tr("Value")}</th>
              </tr>
            </thead>
            <tbody>
              {ROMAN_SYMBOLS.map((s) => (
                <tr key={s.symbol} className="border-t border-line">
                  <td className="py-1 pr-3 text-lg font-semibold">{s.symbol}</td>
                  <td className="py-1 tabular-nums">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div>
            <p className="text-xs font-medium text-muted">{tr("Subtractive pairs")}</p>
            <ul className="mt-1 grid grid-cols-2 gap-x-4">
              {ROMAN_SUBTRACTIVE.map((s) => (
                <li key={s.symbol} className="flex items-baseline justify-between border-t border-line py-1">
                  <span className="text-lg font-semibold">{s.symbol}</span>
                  <span className="tabular-nums">{s.value}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">
              {tr("A smaller symbol before a larger one is subtracted: IV is 5 − 1 = 4, and CM is 1000 − 100 = 900.")}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
