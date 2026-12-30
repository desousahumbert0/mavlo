import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "loan-calculator",
    category: "calculators",
    glyph: "LN",
    slugs: { en: "loan-calculator" },
    texts: {
      en: {
        name: "Loan Calculator",
        title: "Loan Calculator: Monthly Payment and Amortization Table",
        metaDescription: "Work out the monthly payment, total interest and a full amortization table for any fixed-rate loan. Try extra payments and download the schedule as CSV.",
        h1: "Loan Calculator",
        tagline: "See your monthly payment, total interest and a month-by-month repayment table.",
      },
    },
    keywords: ["loan calculator", "monthly payment calculator", "amortization schedule", "mortgage calculator", "loan interest", "car loan calculator", "personal loan", "payment calculator", "amortization table", "extra payments"],
    related: ["percentage-calculator", "date-calculator", "age-calculator"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "A loan calculator answers the questions you ask before you borrow: how much will I pay every month, how much of it is interest, and when will the debt be gone. Enter the amount, the yearly interest rate and the term, and this tool shows the monthly payment, the total interest, the total you will repay and a complete amortization table with one row per month.",
        "You can also add an extra payment each month to see how much interest you would save and how many months sooner the loan would end. The whole calculation runs in your browser; the figures you type are not sent or stored.",
      ],
      howTo: [
        "Type the loan amount and the annual interest rate as a percentage.",
        "Enter the term in years, plus extra months if needed, and pick a currency symbol.",
        "Read the monthly payment, total interest and total repaid. Add an optional extra monthly payment to compare.",
        "Scroll the amortization table, show all months, or download it as a CSV file for a spreadsheet.",
      ],
      howItWorks: {
        paragraphs: [
        "The tool uses the standard fixed-rate, fully amortizing formula that most banks use for mortgages and personal loans: payment = P × r ÷ (1 − (1 + r)^−n), where P is the amount, r the monthly rate (the annual rate divided by 12) and n the number of monthly payments. With a zero rate the payment is simply the amount divided by the number of months.",
        "Each month the interest is the remaining balance times the monthly rate, and the rest of the payment reduces the balance. That is why early payments are mostly interest and later ones mostly principal. Amounts are rounded to cents every month, as lenders do, and the final payment is adjusted so the balance ends at exactly zero.",
        "An extra monthly payment goes straight to the principal, which lowers the balance faster, so less interest accrues and the loan finishes earlier. This is an estimate for a fixed rate with equal payments. It leaves out fees, insurance, taxes and variable or introductory rates, and it uses the nominal rate rather than the APR, so your lender's official figures can differ slightly.",
          "The monthly payment is worked out with the standard amortisation formula, which spreads the loan so that each payment is equal while the balance falls. Early payments are mostly interest, because interest is charged on the full amount still owed; later payments are mostly capital. The total interest figure is the honest cost of the loan, and it grows quickly with the term: stretching a loan over more years cuts the monthly payment but can add a large amount of extra interest.",
        ],
        formula: "payment = P × r ÷ (1 − (1 + r)^−n)\nr = annual rate ÷ 12, n = number of months",
      },
      examples: [
        { title: "200,000 at 5% for 30 years", body: "The monthly payment is about 1,073.64. Over 360 months you repay about 386,500, of which roughly 186,500 is interest." },
        { title: "15,000 at 7% for 5 years", body: "The payment is about 297.02 a month and the total interest is close to 2,821 over 60 months." },
        { title: "Adding 100 a month to a 10,000 loan at 6% for 5 years", body: "The extra payment cuts the term by almost two years, from 60 to about 38 months, and saves roughly 600 in interest compared with paying only the regular instalment." },
        { title: "Five years or seven for the same car", body: "Borrowing 15,000 at 6 percent: over five years the payment is higher each month, but the total interest is far lower than over seven, and the schedule shows both effects plainly." },
      ],
      useCases: [
        "Comparing offers from different lenders by monthly cost and total interest.",
        "Checking how long a car loan or personal loan will really take.",
        "Seeing how extra payments shorten a mortgage and save interest.",
        "Exporting a repayment schedule to a spreadsheet for budgeting.",
        "Checking what monthly payment a given amount and term would mean before visiting a dealer or a bank.",
      ],
      tips: [
        "Compare loans by total interest, not only by the monthly payment: a longer term lowers the payment but raises the total cost.",
        "Try a small extra payment first; even a modest amount can remove months from a long loan.",
        "Compare loans by the total you repay, not the monthly payment alone; a lower monthly figure often just means a longer, more expensive loan.",
      ],
      faqs: [
        { q: "Is this calculator accurate for a mortgage?", a: "It is accurate for fixed-rate loans with equal monthly payments. Mortgages with variable rates, fees, insurance or taxes will differ, so use it as an estimate and check with your lender." },
        { q: "What is an amortization schedule?", a: "It is a table that shows, for every payment, how much goes to interest, how much reduces the debt and what balance remains." },
        { q: "Do extra payments really save money?", a: "Yes. Every extra amount goes to the principal, so future interest is calculated on a smaller balance. Check that your lender allows early payments without a penalty." },
        { q: "Can I enter an interest rate of zero?", a: "Yes. With 0% the payment is the amount divided by the number of months and the interest is zero." },
        { q: "Is my data sent anywhere?", a: "No. All the numbers are calculated in your browser and nothing is stored or uploaded." },
        { q: "Does the payment include insurance or fees?", a: "No. The calculator shows the payment for the amount, interest rate and term you enter. Arrangement fees, insurance and early-repayment charges are set by the lender and come on top, so add them when you compare real offers." },
      ],
    },
  },
  Tool,
};
