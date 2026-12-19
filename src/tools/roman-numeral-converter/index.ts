import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "roman-numeral-converter",
    category: "converters",
    glyph: "XIX",
    slugs: { en: "roman-numeral-converter" },
    texts: {
      en: {
        name: "Roman Numeral Converter",
        title: "Roman Numeral Converter: Numbers to Roman & Back",
        metaDescription:
          "Convert numbers to Roman numerals and Roman numerals back to numbers, from 1 to 3999, with instant validation, worked examples and a full symbol table.",
        h1: "Roman Numeral Converter",
        tagline: "Numbers to Roman numerals and back, with strict validation of the standard rules.",
      },
    },
    keywords: [
      "roman numerals",
      "roman numeral converter",
      "numbers to roman numerals",
      "roman numerals to numbers",
      "how to write roman numerals",
      "roman numerals chart",
      "roman numerals 1 to 100",
      "roman numeral for 2026",
      "mmxxvi",
      "convert roman numerals",
    ],
    related: ["length-converter", "weight-converter", "date-calculator"],
    flags: { new: true },
    updated: "2026-12-19",
  },
  content: {
    en: {
      quickAnswer:
        "To write a number in Roman numerals, split it into thousands, hundreds, tens and ones and write each part with the symbols I (1), V (5), X (10), L (50), C (100), D (500) and M (1000): 2026 = MM + XX + VI = MMXXVI. To read a numeral back, add the symbol values from left to right, subtracting any smaller symbol that stands before a larger one. This converter works in both directions for 1 to 3999 and rejects non-standard forms like IIII or IC.",
      intro: [
        "This Roman numeral converter works in both directions: type an ordinary number and get its Roman numeral, or type a Roman numeral and get its value as a number. It covers the standard range from 1 to 3999, validates what you type as you go, and tells you when a numeral breaks the rules instead of silently guessing what you meant.",
        "Roman numerals are still everywhere: the year at the end of a film's credits, chapter numbers in books, clock and watch dials, the names of monarchs and popes, Super Bowl editions, and the dates carved on buildings and monuments. They are also a school staple. What makes them tricky is that they are not positional like our digits: a symbol's value depends on the symbols standing next to it, so the order matters as much as the symbols themselves.",
      ],
      howTo: [
        "Pick a direction: number to Roman numerals on the left, Roman numerals to number on the right.",
        "Type your value. Numbers can be anything from 1 to 3999; numerals can use only the symbols I, V, X, L, C, D and M, in any mix of upper and lower case.",
        "Read the result as you type and copy it with the Copy button.",
        "If a numeral is not standard, the tool says so and shows the most common mistakes, so you can fix the symbol order and try again.",
      ],
      howItWorks: {
        paragraphs: [
          "Roman numerals are built from seven symbols: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500 and M = 1000. A numeral is read from left to right, adding each symbol's value, with one exception: when a smaller symbol stands immediately before a larger one, it is subtracted instead. That subtractive rule has only six allowed pairs: IV (4), IX (9), XL (40), XC (90), CD (400) and CM (900).",
          "To convert a number, the tool splits it into thousands, hundreds, tens and ones and converts each digit separately with the greedy table of symbols and subtractive pairs. That is why 1994 becomes M (1000) + CM (900) + XC (90) + IV (4) = MCMXCIV, and never something like MDCCCCLXXXXIIII. The digits are independent: the hundreds part of a number never affects how the tens part is written.",
          "Validation is deliberately strict. The symbols I, X, C and M may repeat at most three times in a row, V, L and D may never repeat, and a symbol may only be subtracted from one of the next two larger values, so 99 is XCIX and never IC. The converter checks every numeral by converting it to a number and straight back again: if the round trip does not reproduce exactly what you typed, the numeral is not the standard form and is rejected with an explanation.",
        ],
        formula: "2026 = 2000 + 20 + 6 = MM + XX + VI = MMXXVI\n1994 = 1000 + 900 + 90 + 4 = M + CM + XC + IV = MCMXCIV",
      },
      examples: [
        { title: "The year 2026 in Roman numerals", body: "2026 splits into 2000 (MM), 20 (XX) and 6 (VI), giving MMXXVI. This is the form you will see on film credits and title pages dated this year." },
        { title: "1994 in Roman numerals", body: "1994 = 1000 + 900 + 90 + 4, which is M + CM + XC + IV = MCMXCIV. It is the classic example of all three subtractive pairs working in a single numeral." },
        { title: "What number is XLII?", body: "XL is 40 (50 − 10) and II is 2, so XLII is 42. Read it in chunks: tens first, then ones." },
        { title: "Super Bowl LIX", body: "LIX is 59: L is 50 and IX is 9. Sporting events, monarchs and popes are the places where Roman numerals appear most in modern life." },
      ],
      useCases: [
        "Reading the year on film credits, buildings, monuments and title pages.",
        "Numbering chapters, volumes, appendices and formal outlines.",
        "Understanding clock and watch dials, and why the 4 is often written IIII there.",
        "Decoding the names of monarchs and popes, such as Henry VIII or Louis XIV.",
        "School homework, quizzes and tests about Roman numerals.",
      ],
      tips: [
        "Read a long numeral in chunks from the left: thousands, then hundreds, then tens, then ones. Each chunk uses the same pattern with a different set of symbols.",
        "Only I, X and C can be subtracted, and each one only from the next two larger symbols: I before V or X, X before L or C, C before D or M.",
        "There is no zero in Roman numerals and no way to write negative numbers; the system simply did not have them.",
      ],
      faqs: [
        { q: "How do you write 2026 in Roman numerals?", a: "2026 is MMXXVI: MM for 2000, XX for 20 and VI for 6. Each part of the number is converted separately and the pieces are joined in order." },
        { q: "What is the largest number this converter handles?", a: "3999, which is MMMCMXCIX. Beyond that, historical writers used a bar over a numeral (a vinculum) to multiply it by 1000, but that notation cannot be typed on a normal keyboard and is not part of the standard system taught today." },
        { q: "Is IC a valid way to write 99?", a: "No. A symbol can only be subtracted from one of the next two larger values, and I can only precede V or X. The standard form of 99 is XCIX: XC for 90 and IX for 9." },
        { q: "Why do clocks and watches show IIII instead of IV?", a: "Tradition. Clockmakers have used IIII for centuries, probably because it balances the VIII on the opposite side of the dial and because it was common in Roman times too. It is a deliberate exception on dials, not the standard form." },
        { q: "How do you write 5000 in Roman numerals?", a: "There is no standard single-symbol form. In medieval and later writing, 5000 was written as V with a bar over it, meaning 5 × 1000. For everyday purposes the standard system stops at 3999." },
        { q: "What number is MMXXVI?", a: "MMXXVI is 2026: MM = 2000, XX = 20 and VI = 6. It is the numeral used for this year on credits, certificates and monuments." },
      ],
    },
  },
  Tool,
};
