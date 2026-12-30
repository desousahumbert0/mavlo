import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "bmi-calculator",
    category: "calculators",
    glyph: "BMI",
    slugs: { en: "bmi-calculator" },
    texts: {
      en: {
        name: "BMI Calculator",
        title: "BMI Calculator: Body Mass Index With Healthy Range",
        metaDescription: "Calculate your BMI from weight and height in kg/cm or lb/ft. See your WHO category, your healthy weight range and a clear scale. Free and private.",
        h1: "BMI Calculator",
        tagline: "Find your body mass index and see where it falls on the WHO scale.",
      },
    },
    keywords: ["bmi calculator", "body mass index", "bmi", "calculate bmi", "bmi chart", "bmi for adults", "healthy weight", "ideal weight range", "bmi kg cm", "bmi pounds feet"],
    related: ["weight-converter", "length-converter", "percentage-calculator"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "The body mass index, or BMI, is a single number that relates your weight to your height. It is widely used to screen adults for weight categories, from underweight to obesity. This calculator takes your weight and height in metric or imperial units, shows your BMI, the World Health Organization category it falls in, and the range of weights that would give a BMI between 18.5 and 24.9 at your height.",
        "Everything is calculated in your browser as you type. Nothing you enter is sent anywhere or stored, which matters for a number many people consider personal.",
      ],
      howTo: [
        "Choose metric (kilograms and centimetres) or imperial (pounds, feet and inches).",
        "Type your weight and your height. The result updates as you type.",
        "Read your BMI, your category on the scale, and the healthy weight range for your height.",
        "If you want to compare, change the weight and watch how the BMI and the marker move.",
      ],
      howItWorks: {
        paragraphs: [
        "BMI is your weight in kilograms divided by your height in metres squared. A person who weighs 70 kg and is 1.75 m tall has a BMI of 70 divided by 3.0625, which is about 22.9. With pounds and inches the tool first converts to kilograms and centimetres, so the result is the same whichever units you use.",
        "The categories follow the World Health Organization for adults: below 18.5 is underweight (split into mild, moderate and severe thinness), 18.5 to 24.9 is a healthy weight, 25 to 29.9 is overweight, and 30 or more is obesity, divided into classes I, II and III at 30, 35 and 40. The healthy range shown is the set of weights that keep the BMI between 18.5 and 24.9 for your height.",
        "BMI is a screening tool, not a diagnosis. It does not tell fat from muscle, so a very muscular person can have a high BMI without excess fat. It does not account for age, sex, body build or where fat is stored, and it is not designed for children, teenagers or pregnant women, who use different charts. Use it as a starting point and talk to a doctor about your health.",
          "BMI is a screening ratio, not a diagnosis: it compares weight with height squared and sorts the result into bands defined by the World Health Organization. It does not distinguish muscle from fat, nor where weight is carried, so athletes often score high and older adults can score normal while carrying too little muscle. Treat the number as a prompt for a conversation with a professional, not as a verdict on your health.",
        ],
        formula: "BMI = weight (kg) ÷ height (m)²\nBMI = 703 × weight (lb) ÷ height (in)²",
      },
      examples: [
        { title: "70 kg and 175 cm", body: "The BMI is about 22.9, inside the healthy range of 18.5 to 24.9. At 175 cm the healthy weights run from about 56.7 kg to 76.3 kg." },
        { title: "154 lb and 5 ft 9 in", body: "The tool converts to about 69.9 kg and 175.3 cm and shows a BMI close to 22.7, in the healthy range." },
        { title: "95 kg and 180 cm", body: "The BMI is about 29.3, at the upper end of overweight. The healthy range for 180 cm is roughly 59.9 to 80.7 kg." },
        { title: "Checking a growth chart entry", body: "A nurse records 41 kg and 1.42 m: the BMI of 20.3 can be plotted on the age-specific chart, which is the correct comparison for children, not the adult bands." },
      ],
      useCases: [
        "Getting a quick idea of where your weight sits for your height.",
        "Checking the weight range associated with a healthy BMI before talking to a doctor or dietitian.",
        "Tracking how your BMI changes as your weight changes over time.",
        "Comparing metric and imperial values without doing the conversion by hand.",
        "Getting a first indication of which weight band you fall into before a medical check-up or a fitness programme.",
      ],
      tips: [
        "Measure your height without shoes and your weight at the same time of day for comparable results.",
        "If you train a lot, treat the BMI with care: muscle weighs more than fat.",
        "Measure height without shoes, in the morning if you can: most people are a few millimetres taller before the day compresses the spine.",
      ],
      faqs: [
        { q: "What is a healthy BMI?", a: "For adults, a BMI from 18.5 to 24.9 is considered a healthy weight by the World Health Organization." },
        { q: "Is BMI accurate?", a: "It is a simple screening number. It cannot distinguish muscle from fat and ignores age, sex and body build, so it can be misleading for athletes, older adults and some body types." },
        { q: "Can I use it for children or teenagers?", a: "No. Children and teenagers are assessed with BMI-for-age percentile charts, which this tool does not use. Ask a paediatrician." },
        { q: "Does the tool save my weight or height?", a: "No. The calculation happens in your browser and nothing is sent or stored." },
        { q: "Why does my result differ from another calculator?", a: "Rounding and slightly different category limits can change the decimals, but the formula is the same. Differences are usually a tenth or two." },
        { q: "Why does my BMI look wrong when I am fit?", a: "BMI cannot tell muscle from fat, and muscle is denser, so muscular people are pushed into higher bands. Waist measurement and body composition give a fuller picture; use BMI as a rough screen only." },
      ],
    },
  },
  Tool,
};
