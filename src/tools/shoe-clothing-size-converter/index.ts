import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "shoe-clothing-size-converter",
    category: "converters",
    glyph: "SZ",
    slugs: { en: "shoe-clothing-size-converter" },
    texts: {
      en: {
        name: "Shoe & Clothing Size Converter",
        title: "Shoe & Clothing Size Converter: EU, US, UK",
        metaDescription: "Convert shoe and clothing sizes between EU, US and UK for men and women. See foot length in cm and the letter size, with clear notes on how brands differ.",
        h1: "Shoe & Clothing Size Converter",
        tagline: "Translate shoe and clothing sizes between EU, US and UK in one step.",
      },
    },
    keywords: ["shoe size converter", "clothing size converter", "eu to us shoe size", "us to eu shoe size", "uk shoe size", "size chart", "women shoe size", "men shoe size", "dress size converter", "european size to us"],
    related: ["length-converter", "weight-converter", "aspect-ratio-calculator"],
    flags: { new: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "Buying clothes or shoes from another country usually means decoding a different size system. A European 40, a US 8 and a UK 6 can all describe the same shoe, and a medium might be a 38 or a 10 depending on where you shop. This converter translates shoe and clothing sizes between EU, US and UK for men and for women, and also shows the foot length in centimetres and the letter size.",
        "It runs entirely in your browser with built-in tables, so there is nothing to upload. The results are guides: sizes are not standardised across brands, so use them to narrow your choice and then check the seller's own size chart.",
      ],
      howTo: [
        "Choose Shoes or Clothing, then Women or Men.",
        "Pick the system you know (EU, US, UK, foot length or letter) and select your size from the list.",
        "Read the equivalent sizes in the other systems, shown side by side.",
        "Before you buy, compare the result with the brand's size chart and, for shoes, with your foot length.",
      ],
      howItWorks: {
        paragraphs: [
        "Shoe sizes in this tool are all derived from one number, the length of the foot. A men's US 7 corresponds to a foot of about 25.0 cm, and every full size adds roughly 0.85 cm, the old barleycorn unit. The European size follows the Paris point system, about 1.5 times the foot length plus an allowance, and rounded to half sizes. Women's US sizes run about 1.5 above the men's size for the same foot, and UK sizes are about one (men) or two (women) below the US size.",
        "Clothing sizes use compact tables. For women, a European 36 matches a UK 8, a US 4 and a letter S, and each step of two in the EU size adds two UK sizes and two US sizes. For men's tops, US and UK sizes are the chest measurement in inches, while the EU number is the jacket size. The centimetre column gives the approximate bust or chest for a guide.",
        "Real life is messier than any table. Brands use their own lasts and patterns, athletic shoes often fit differently from dress shoes, and many labels run small or large. Treat the result as the closest standard equivalent, within half a size for shoes, and always check the brand's chart when it is available.",
          "Shoe and clothing sizes are labels, not measurements, and each system grew up independently, which is why conversions are tables rather than formulas. For shoes, the only reliable common ground is the length of your foot in centimetres: measure it standing, in the evening, and match that length in the table. Clothing adds another layer, because brands cut differently within the same labelled size, so treat clothing conversions as a starting point and check the maker's own chart before ordering.",
        ],
        formula: "EU ≈ 1.5 × (foot length in cm + 1.5)\nMen's US ≈ 7 + (foot length − 25) ÷ 0.847",
      },
      examples: [
        { title: "EU 39 women's shoes", body: "This is about a US 8, a UK 6 and a foot length near 24.5 cm." },
        { title: "US 10 men's shoes", body: "This is about a UK 9, an EU 43.5 and a foot length near 27.5 cm." },
        { title: "Women's size M", body: "A medium is about EU 38, UK 10 and US 6, matching a bust of around 90 cm." },
        { title: "Ordering trainers from a US store", body: "Your foot measures 26.5 cm, a European 42. The table shows that as a US men's 9, and you order that instead of guessing from the size you wear in another brand." },
      ],
      useCases: [
        "Ordering shoes or clothes from an international shop.",
        "Understanding a size shown in a different system on a product page.",
        "Choosing a gift size when you only know the size in another country.",
        "Checking which size to expect when travelling and shopping abroad.",
        "Buying clothes from a foreign shop as a gift when you only know the size the person wears at home.",
      ],
      tips: [
        "Measure your foot in the evening, when it is largest, and use the longer foot.",
        "If you are between two sizes, many people choose the larger one for shoes and read reviews for clothing.",
        "Measure feet in the evening and standing up: feet spread and lengthen slightly during the day, and most returns are shoes that felt fine in the morning.",
      ],
      faqs: [
        { q: "Are these conversions exact?", a: "No. They are close standard equivalents. Sizes are not standardised between brands, so a shoe can fit half a size differently depending on the maker." },
        { q: "What is the difference between UK and US shoe sizes?", a: "For the same foot, a UK size is about one smaller than the US size for men and about two smaller for women." },
        { q: "Why are men's and women's sizes different?", a: "The scales were set separately. A women's US size is about 1.5 higher than the men's US size for the same foot length." },
        { q: "Does the tool include children's sizes?", a: "No. This version covers adult men and women. Children's sizes follow different tables and change quickly, so use the brand's chart." },
        { q: "Is anything sent to a server?", a: "No. The tables are part of the page and the conversion happens in your browser." },
        { q: "Why does the same size fit differently between brands?", a: "The labelled size comes from each maker's own last or pattern, and there is no enforced standard behind the number. The converter maps the official systems; individual brands can still run large or small, which reviews often warn about." },
      ],
    },
  },
  Tool,
};
