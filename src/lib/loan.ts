/** Fixed-rate, fully amortising loan (the usual "French" method used by most banks). */
export type LoanInput = {
  principal: number;
  /** Nominal annual interest rate in percent, e.g. 5.5. */
  annualRatePercent: number;
  months: number;
  /** Optional extra amount paid with every instalment. */
  extraMonthly?: number;
};

export type ScheduleRow = { n: number; payment: number; interest: number; principal: number; balance: number };
export type LoanResult = {
  payment: number;
  rows: ScheduleRow[];
  totalInterest: number;
  totalPaid: number;
  /** Months until the loan is repaid (shorter than `months` when extra payments are used). */
  monthsToPayoff: number;
};

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Regular monthly instalment (without extra payments). */
export function monthlyPayment(principal: number, annualRatePercent: number, months: number): number {
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export function loanProblem(i: LoanInput): "principal" | "rate" | "term" | "extra" | null {
  if (!(i.principal > 0) || i.principal > 1e10) return "principal";
  if (!(i.annualRatePercent >= 0) || i.annualRatePercent > 100) return "rate";
  if (!Number.isInteger(i.months) || i.months < 1 || i.months > 1200) return "term";
  if (i.extraMonthly !== undefined && !(i.extraMonthly >= 0)) return "extra";
  return null;
}

/** Builds the full amortisation table. Amounts are rounded to cents each month, as a bank does; the last payment absorbs the rounding. */
export function amortize(i: LoanInput): LoanResult {
  const r = i.annualRatePercent / 100 / 12;
  const base = round2(monthlyPayment(i.principal, i.annualRatePercent, i.months));
  const extra = round2(i.extraMonthly ?? 0);
  const rows: ScheduleRow[] = [];
  let balance = round2(i.principal);
  let totalInterest = 0;
  let totalPaid = 0;
  for (let n = 1; n <= i.months && balance > 0; n++) {
    const interest = round2(balance * r);
    let pay = round2(base + extra);
    const last = n === i.months || pay >= round2(balance + interest);
    if (last) pay = round2(balance + interest);
    const principalPart = round2(pay - interest);
    balance = last ? 0 : round2(balance - principalPart);
    rows.push({ n, payment: pay, interest, principal: principalPart, balance });
    totalInterest += interest;
    totalPaid += pay;
  }
  return { payment: base, rows, totalInterest: round2(totalInterest), totalPaid: round2(totalPaid), monthsToPayoff: rows.length };
}

/** Rows as CSV text (semicolon-free, dot decimals) for a spreadsheet. */
export function scheduleToCsv(rows: ScheduleRow[]): string {
  const head = "month,payment,interest,principal,balance";
  return [head, ...rows.map((r) => [r.n, r.payment, r.interest, r.principal, r.balance].map((v) => (typeof v === "number" ? v.toFixed(2).replace(/\.00$/, "") : v)).join(","))].join("\n");
}
