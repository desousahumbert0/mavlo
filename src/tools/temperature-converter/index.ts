import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "temperature-converter",
    category: "converters",
    glyph: "°C",
    slugs: { en: "temperature-converter" },
    texts: {
      en: {
        name: "Temperature Converter",
        title: "Temperature Converter: Celsius, Fahrenheit, Kelvin",
        metaDescription:
          "Convert Celsius, Fahrenheit and Kelvin instantly, with the formulas, a table in every scale and reference temperatures. Free, exact and private.",
        h1: "Temperature Converter",
        tagline: "Celsius, Fahrenheit and Kelvin converted instantly, with the formula shown.",
      },
    },
    keywords: [
      "temperature converter",
      "celsius to fahrenheit",
      "fahrenheit to celsius",
      "celsius to kelvin",
      "kelvin to celsius",
      "convert temperature",
      "100 degrees fahrenheit in celsius",
      "body temperature in fahrenheit",
    ],
    related: ["length-converter", "weight-converter", "roman-numeral-converter"],
    presets: [
      { label: "Celsius to Fahrenheit", query: "from=c&to=f", keywords: ["celsius to fahrenheit", "c to f", "degrees celsius to fahrenheit"] },
      { label: "Fahrenheit to Celsius", query: "from=f&to=c", keywords: ["fahrenheit to celsius", "f to c", "degrees fahrenheit to celsius"] },
      { label: "Celsius to Kelvin", query: "from=c&to=k", keywords: ["celsius to kelvin", "c to k"] },
      { label: "Kelvin to Celsius", query: "from=k&to=c", keywords: ["kelvin to celsius", "k to c"] },
    ],
    flags: { new: true },
    updated: "2026-12-29",
  },
  content: {
    en: {
      quickAnswer:
        "To convert Celsius to Fahrenheit, multiply by 9/5 and add 32: 100 °C = 212 °F. To convert Fahrenheit to Celsius, subtract 32 and multiply by 5/9: 68 °F = 20 °C. Kelvin is Celsius shifted by 273.15: 0 °C = 273.15 K, and kelvin never goes below zero. Type any value above and this converter shows it in all three scales at once.",
      intro: [
        "This temperature converter turns Celsius into Fahrenheit, Fahrenheit into Celsius and either of them into Kelvin, in both directions, as you type. Under the result you get the same temperature in every scale at once, plus a table of reference temperatures — freezing water, body temperature, a boiling kettle — so you can sanity-check the number you are looking at.",
        "Temperature conversion confuses people more than any other unit change because the scales do not share a zero. Zero degrees Celsius is not zero degrees Fahrenheit, so converting is not a simple multiplication like metres to feet: every formula has an offset in it, and using the wrong one (or forgetting whether to add or subtract 32) is the classic mistake. The converter handles the offsets for you, and the explanation below shows exactly what it does.",
      ],
      howTo: [
        "Type the temperature in the Value box.",
        "Choose the scale it is in under From, and the scale you want under To.",
        "Read the converted temperature, or open the table to see the value in Celsius, Fahrenheit and Kelvin together.",
        "Use the swap button to reverse the direction with the result already filled in.",
      ],
      howItWorks: {
        paragraphs: [
          "Celsius and Fahrenheit divide the gap between water freezing and boiling into 100 and 180 degrees respectively, but they start at different points: water freezes at 0 °C and 32 °F. That is why converting Celsius to Fahrenheit is a stretch and a shift — multiply by 9/5 (the ratio of the degree sizes) and add 32 (the offset between the zeros) — while converting back means undoing both in reverse order: subtract 32, then multiply by 5/9.",
          "Kelvin is the scientific scale. It uses the same degree size as Celsius but starts at absolute zero, the coldest temperature that can exist, so converting between Celsius and Kelvin is a pure shift of 273.15 with no multiplication. Temperatures below absolute zero (−273.15 °C, −459.67 °F, 0 K) are physically impossible, and the converter warns you if a value goes under it.",
          "A handy coincidence: −40 is the same temperature in Celsius and Fahrenheit, the one point where the two scales cross. And a difference of 1 °C is a difference of exactly 1 K, but 1.8 °F — worth remembering when a recipe or a specification talks about a rise of so many degrees rather than a temperature.",
        ],
        formula: "°F = °C × 9/5 + 32\n°C = (°F − 32) × 5/9\nK = °C + 273.15",
      },
      examples: [
        { title: "Oven temperatures: 180 °C in Fahrenheit", body: "180 °C = 356 °F, the standard moderate oven in most recipes (often written as 350 °F). Gas mark 4 is the same setting." },
        { title: "A fever: 38.5 °C in Fahrenheit", body: "38.5 °C = 101.3 °F. Normal body temperature is 37 °C = 98.6 °F, which is why American thermometers use that figure." },
        { title: "Weather in the United States: 77 °F in Celsius", body: "77 °F = 25 °C, a warm day. The forecast range 50-90 °F that looks extreme to European eyes is just 10-32 °C." },
        { title: "Absolute zero in every scale", body: "Absolute zero is −273.15 °C = −459.67 °F = 0 K. Nothing can be colder, which is why Kelvin has no negative temperatures and no degree symbol." },
      ],
      useCases: [
        "Following recipes written for the other scale, especially oven temperatures.",
        "Understanding weather forecasts when travelling between Europe and the United States.",
        "Reading body temperature on a thermometer that shows the unfamiliar scale.",
        "School and lab work with Kelvin, absolute zero and temperature differences.",
        "Checking specifications for electronics, materials and industrial processes.",
      ],
      tips: [
        "For a quick mental estimate, double the Celsius and add 30: 20 °C ≈ 70 °F (the exact answer is 68). Close enough for weather, not for cooking or medicine.",
        "Never write degrees Kelvin: the unit is simply kelvin, symbol K, with no degree sign and no capital in the name.",
        "When a text gives a temperature difference rather than a temperature, do not add 32: a rise of 10 °C is a rise of 18 °F, full stop.",
      ],
      faqs: [
        { q: "How do I convert Celsius to Fahrenheit?", a: "Multiply the Celsius temperature by 9/5 and add 32. For example, 25 °C × 9/5 = 45, plus 32 gives 77 °F. To go back, subtract 32 first and then multiply by 5/9." },
        { q: "What is 100 degrees Fahrenheit in Celsius?", a: "100 °F is 37.8 °C: subtract 32 to get 68, multiply by 5/9 to get 37.8. It is just above normal body temperature, which is why 100 °F feels like a hot day." },
        { q: "How do I convert Celsius to Kelvin?", a: "Add 273.15. Room temperature of 21 °C is 294.15 K, and water freezes at 273.15 K. Kelvin to Celsius is the same step backwards: subtract 273.15." },
        { q: "Why does Kelvin have no degree symbol?", a: "Because kelvin measures from an absolute physical zero rather than an arbitrary point on a scale, the unit is written as just K, like metres or seconds. 300 K is read as three hundred kelvin, never three hundred degrees kelvin." },
        { q: "Where do Celsius and Fahrenheit give the same number?", a: "At −40. It is the single temperature where the two scales cross: −40 °C = −40 °F, a fact worth remembering for very cold weather in Canada and the northern United States." },
        { q: "What is absolute zero?", a: "The lowest temperature possible, where particles have the minimum energy physics allows: −273.15 °C, −459.67 °F and exactly 0 K by definition. Nothing can be colder, so any value below it is a mistake in the input." },
      ],
    },
  },
  Tool,
};
