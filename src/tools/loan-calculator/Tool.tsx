"use client";

import { useTr } from "@/i18n/tr";
import { useMemo, useState } from "react";
import Stat from "@/components/ui/Stat";
import { downloadBlob } from "@/lib/download";
import { parseNumber } from "@/lib/format";
import { amortize, loanProblem, scheduleToCsv } from "@/lib/loan";

const CURRENCIES = ["€", "$", "£", ""] as const;
const PAGE = 24;

export default function LoanCalculator() {
  const tr = useTr();
  const [amount, setAmount] = useState("200000");
  const [rate, setRate] = useState("5");
  const [years, setYears] = useState("30");
  const [months, setMonths] = useState("0");
  const [extra, setExtra] = useState("0");
  const [cur, setCur] = useState<(typeof CURRENCIES)[number]>("€");
  const [showAll, setShowAll] = useState(false);

  const input = useMemo(() => {
    const p = parseNumber(amount);
    const r = parseNumber(rate);
    const y = parseNumber(years) ?? 0;
    const m = parseNumber(months) ?? 0;
    const e = parseNumber(extra) ?? 0;
    if (p === null || r === null) return null;
    return { principal: p, annualRatePercent: r, months: Math.round(y * 12 + m), extraMonthly: e };
  }, [amount, rate, years, months, extra]);
  const problem = input ? loanProblem(input) : "principal";
  const result = useMemo(() => (input && !problem ? amortize(input) : null), [input, problem]);

  const money = (n: number) => `${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${cur ? ` ${cur}` : ""}`;
  const rows = result ? (showAll ? result.rows : result.rows.slice(0, PAGE)) : [];
  const saved = result && input && (input.extraMonthly ?? 0) > 0 ? amortize({ ...input, extraMonthly: 0 }) : null;

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="label" htmlFor="ln-amount">
            {tr("Loan amount")}
          </label>
          <input id="ln-amount" className="input" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="ln-rate">
            {tr("Annual interest rate (%)")}
          </label>
          <input id="ln-rate" className="input" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="ln-cur">
            {tr("Currency symbol")}
          </label>
          <select id="ln-cur" className="input" value={cur} onChange={(e) => setCur(e.target.value as (typeof CURRENCIES)[number])}>
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c === "" ? tr("None") : c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="ln-years">
            {tr("Term: years")}
          </label>
          <input id="ln-years" className="input" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="ln-months">
            {tr("Term: extra months")}
          </label>
          <input id="ln-months" className="input" inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="ln-extra">
            {tr("Extra payment each month (optional)")}
          </label>
          <input id="ln-extra" className="input" inputMode="decimal" value={extra} onChange={(e) => setExtra(e.target.value)} />
        </div>
      </div>

      {problem && (
        <p className="alert-error" role="alert">
          {problem === "principal"
            ? tr("Enter a loan amount greater than zero.")
            : problem === "rate"
              ? tr("Enter an interest rate between 0 and 100.")
              : problem === "term"
                ? tr("Enter a term between 1 month and 100 years.")
                : tr("The extra payment must be zero or more.")}
        </p>
      )}

      {result && (
        <div className="space-y-5" aria-live="polite">
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label={tr("Monthly payment")} value={money(result.payment + (input?.extraMonthly ?? 0))} hint={(input?.extraMonthly ?? 0) > 0 ? tr("Includes your extra payment") : undefined} />
            <Stat label={tr("Total interest")} value={money(result.totalInterest)} />
            <Stat label={tr("Total paid")} value={money(result.totalPaid)} />
            <Stat label={tr("Months to pay off")} value={String(result.monthsToPayoff)} />
          </dl>
          {saved && (
            <p className="rounded-xl border border-line bg-surface-2 p-3 text-sm">
              {tr("With the extra payment you save {0} in interest and finish {1} months earlier.", money(saved.totalInterest - result.totalInterest), String(saved.monthsToPayoff - result.monthsToPayoff))}
            </p>
          )}

          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold">{tr("Amortization schedule")}</h3>
              <button type="button" className="btn btn-sm" onClick={() => downloadBlob(new Blob([scheduleToCsv(result.rows)], { type: "text/csv" }), "loan-schedule.csv")}>
                {tr("Download CSV")}
              </button>
            </div>
            <div className="max-h-96 overflow-auto rounded-xl border border-line">
              <table className="w-full min-w-[32rem] text-right text-sm tabular-nums">
                <thead className="sticky top-0 bg-surface-2 text-xs text-muted">
                  <tr>
                    <th className="px-3 py-2 text-left">{tr("Month")}</th>
                    <th className="px-3 py-2">{tr("Payment")}</th>
                    <th className="px-3 py-2">{tr("Interest")}</th>
                    <th className="px-3 py-2">{tr("Principal")}</th>
                    <th className="px-3 py-2">{tr("Balance")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.n} className="border-t border-line">
                      <td className="px-3 py-1.5 text-left">{r.n}</td>
                      <td className="px-3 py-1.5">{money(r.payment)}</td>
                      <td className="px-3 py-1.5">{money(r.interest)}</td>
                      <td className="px-3 py-1.5">{money(r.principal)}</td>
                      <td className="px-3 py-1.5">{money(r.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {result.rows.length > PAGE && (
              <button type="button" className="btn btn-sm mt-2" onClick={() => setShowAll((v) => !v)}>
                {showAll ? tr("Show fewer rows") : tr("Show all {0} months", String(result.rows.length))}
              </button>
            )}
          </div>
          <p className="text-sm text-muted">{tr("Estimate for a fixed-rate loan with equal monthly payments. Fees, insurance and variable rates are not included, so your lender's figures may differ.")}</p>
        </div>
      )}
    </div>
  );
}
