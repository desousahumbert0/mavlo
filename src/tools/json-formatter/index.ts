import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "json-formatter",
    category: "developer-tools",
    glyph: "{ }",
    slugs: { en: "json-formatter" },
    texts: {
      en: {
        name: "JSON Formatter & Validator",
        title: "JSON Formatter & Validator: Beautify, Minify, Fix Errors",
        metaDescription:
          "Format, minify and validate JSON in your browser. Clear error messages with line and column, optional key sorting, copy and download. Your data is never uploaded.",
        h1: "JSON Formatter & Validator",
        tagline: "Beautify, minify and check JSON, with errors explained in plain language.",
      },
    },
    keywords: ["json", "json formatter", "json validator", "json beautifier", "json pretty print", "minify json", "format json", "validate json", "json lint", "json viewer", "json parser", "api response"],
    related: ["base64-encoder-decoder", "case-converter", "word-counter"],
    flags: { new: true, popular: true },
    updated: "2026-10-12",
  },
  content: {
    en: {
      intro: [
        "JSON is the format most web services use to exchange data, and it is unforgiving: a single missing quote or an extra comma makes a whole document invalid. This tool checks your JSON as you type, tells you exactly where it goes wrong, and lets you format it with indentation or squeeze it down to one line.",
        "Everything is processed in your browser. The text you paste, which may include API responses, configuration files or tokens, is never uploaded or stored.",
      ],
      howTo: [
        "Paste or type your JSON into the input box. It is checked immediately.",
        "If it is invalid, read the message under the box. It names the problem and the line and column, and the button next to it jumps to that spot.",
        "Choose Format to indent the document (2 spaces, 4 spaces or tabs) or Minify to remove all unnecessary whitespace. Tick “Sort keys” to order object properties alphabetically.",
        "Copy the result or download it as a .json file.",
      ],
      howItWorks: {
        paragraphs: [
          "The tool uses its own strict parser that follows the JSON standard (RFC 8259). That means double-quoted strings and property names only, no comments, no trailing commas, no single quotes and no bare words other than true, false and null. When something breaks those rules, the message explains what was expected at that position instead of only naming a character.",
          "Formatting does not go through the usual parse-and-rewrite step. The parser keeps the original text of every number and string, so values are never altered: a long identifier such as 12345678901234567890 stays exactly as written instead of being rounded, and 1.10 does not become 1.1. Only whitespace changes, plus the order of keys if you ask for sorting.",
          "Some producers write the same key twice in one object. The standard does not forbid it, but most readers keep only the last value, so the tool lists duplicate keys as a warning. Sorting keys changes the order in which properties appear, which JSON treats as insignificant but other tools, such as a diff, may not. Very large documents work, but your browser's memory is the limit.",
        ],
        formula: "valid JSON = one value: object, array, string, number, true, false or null\nminify = remove whitespace outside strings",
      },
      examples: [
        { title: "A trailing comma in an object", body: "{\"name\": \"Ana\", \"age\": 30,} is reported as invalid with the note that a trailing comma is not allowed. Remove the comma before the closing brace and it becomes valid." },
        { title: "Single quotes copied from JavaScript", body: "{'name': 'Ana'} is not JSON. The message points out that strings and property names need double quotes." },
        { title: "Minifying before sending", body: "A formatted configuration of several hundred lines can be minified to one line to paste into a request body or an environment variable." },
      ],
      useCases: [
        "Reading an API response that arrives as one unbroken line.",
        "Finding the exact line of a syntax error in a configuration file.",
        "Minifying JSON before storing or sending it.",
        "Sorting keys to make two documents easier to compare by eye.",
      ],
      tips: [
        "Comments, trailing commas and single quotes are common in JavaScript objects and in files such as tsconfig.json, but they are not valid JSON. Remove them before validating.",
        "If your text starts with a stray character such as a byte-order mark, the tool ignores it for you.",
      ],
      faqs: [
        { q: "Is my JSON sent to a server?", a: "No. Parsing and formatting happen in your browser and the text never leaves your device." },
        { q: "What does this validator accept as valid JSON?", a: "It follows the JSON standard strictly: one value, strings and names in double quotes, no comments or trailing commas, numbers without leading zeros, and only the escapes the standard allows." },
        { q: "Why is my JSON invalid when it works in my code?", a: "JavaScript allows single quotes, unquoted keys, comments and trailing commas in object literals. JSON does not, so a literal that runs fine can still be invalid JSON." },
        { q: "Will formatting change my numbers?", a: "No. Numbers and strings are copied exactly as written. Only the whitespace between values changes, and key order if you choose to sort." },
        { q: "Is there a size limit?", a: "No fixed limit. Documents of several megabytes work on a modern computer, but very large files may be slow on a phone because your browser has to hold them in memory." },
      ],
    },
  },
  Tool,
};
