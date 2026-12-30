import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "base64-encoder-decoder",
    category: "developer-tools",
    glyph: "B64",
    slugs: { en: "base64-encoder-decoder" },
    texts: {
      en: {
        name: "Base64 Encoder & Decoder",
        title: "Base64 Encode & Decode: Text and Files, UTF-8 Safe",
        metaDescription:
          "Encode text or files to Base64 and decode Base64 back to text. Handles UTF-8, emoji, URL-safe Base64 and missing padding, with clear errors. Runs in your browser.",
        h1: "Base64 Encoder & Decoder",
        tagline: "Convert text and files to Base64 and back, without breaking accents or emoji.",
      },
    },
    keywords: ["base64", "base64 encode", "base64 decode", "encode", "decode", "base64 to text", "text to base64", "base64 url safe", "data url", "atob", "btoa", "utf-8", "file to base64"],
    related: ["json-formatter", "case-converter", "password-generator"],
    flags: { new: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "Base64 is a way of writing any data, including text, images and files, using only 64 safe characters: letters, digits, plus and slash. It is used inside email, web addresses, data URLs and API tokens whenever binary data has to travel through a channel that only handles plain text.",
        "This tool encodes text or a file into Base64 and decodes Base64 back again. It treats text as UTF-8, so accents, non-Latin alphabets and emoji survive the round trip, which is where many quick Base64 tools go wrong. Everything runs in your browser.",
      ],
      howTo: [
        "Choose Encode or Decode.",
        "Type or paste your text. To encode a file instead, use the file box and pick it from your device.",
        "When encoding, choose the URL-safe alphabet or remove the padding if the receiving system asks for it.",
        "Copy the result or download it. If decoded data is not text, download it as a file.",
      ],
      howItWorks: {
        paragraphs: [
          "Base64 takes the data three bytes at a time and writes each group of 24 bits as four characters, six bits per character. The output is about one third larger than the input. When the data does not fill the last group, one or two = signs are added as padding. The URL-safe form replaces + with - and / with _ so the result can sit inside a web address, and often drops the padding.",
          "Text has to become bytes before it can be encoded. This tool uses UTF-8, the encoding of the web, so “café” becomes five bytes and “😀” becomes four. Older browser functions such as btoa work only on single-byte characters and fail or garble anything else, which is why decoding here also checks that the bytes form valid UTF-8 text.",
          "Decoding is forgiving about layout and strict about content. Spaces and line breaks are ignored, missing padding is added, the URL-safe alphabet is accepted, and a data: prefix is stripped. Characters that do not belong in Base64, wrong padding or an impossible length are reported with a message. Base64 is an encoding, not encryption: anyone can decode it, so never use it to protect secrets.",
          "Base64 represents every three bytes of data as four characters from a 64-character alphabet, which is why encoded text is about a third longer than the original. Text is treated as UTF-8 before encoding, so accented letters and emoji survive the round trip, unlike in some tools that mangle anything outside plain ASCII. The URL-safe option swaps two characters and drops padding, for values that travel inside web addresses and tokens.",
        ],
        formula: "3 bytes (24 bits) → 4 characters of 6 bits\nencoded size ≈ original size × 4 ÷ 3",
      },
      examples: [
        { title: "Encoding “Hello”", body: "Hello becomes SGVsbG8=. Decoding that string returns Hello." },
        { title: "Accents and emoji", body: "“café 😀” encodes to Y2Fmw6kg8J+YgA==. Decoding it returns the same text, because both sides use UTF-8." },
        { title: "URL-safe Base64", body: "Tick URL-safe to replace + and / with - and _, and remove the padding to use the result inside a URL or a token." },
        { title: "Reading a value hidden in a token", body: "Paste the middle section of a JSON Web Token and decode it to read the JSON claims it carries, such as the expiry time, without sending the token to a server." },
      ],
      useCases: [
        "Reading the payload of a token or a configuration value that is stored as Base64.",
        "Embedding a small file or image as a data URL in HTML, CSS or JSON.",
        "Preparing text for systems that accept only ASCII characters.",
        "Checking what an encoded string really contains before trusting it.",
        "Embedding a small image or font as a data URI in a stylesheet or an email template.",
      ],
      tips: [
        "If decoding shows unreadable characters, the data is probably not text, for example an image or a compressed file. Download it as a file instead.",
        "Base64 does not hide anything. Treat encoded passwords and keys as if they were plain text.",
        "If a decode fails, check for stray spaces or line breaks copied with the text, and try the URL-safe alphabet if the value came from an address bar.",
      ],
      faqs: [
        { q: "Is my data uploaded?", a: "No. Encoding and decoding happen in your browser and nothing is sent to a server." },
        { q: "Why does Base64 make data bigger?", a: "Every 3 bytes become 4 characters, so the result is about 33% larger than the original, plus a little padding." },
        { q: "Does it handle UTF-8 and emoji correctly?", a: "Yes. Text is converted to UTF-8 bytes before encoding and decoded strictly from UTF-8 afterwards, so accents, other alphabets and emoji are preserved." },
        { q: "What is URL-safe Base64?", a: "A variant that uses - and _ instead of + and /, so the text does not need escaping inside a web address. It often omits the = padding as well. The decoder accepts both forms." },
        { q: "Is Base64 a way to protect information?", a: "No. It is a reversible encoding that anyone can decode in seconds. Use proper encryption if you need secrecy." },
        { q: "Is Base64 a form of encryption?", a: "No. Base64 is only an encoding: anyone can decode it instantly, and it protects nothing. It exists to carry binary data safely through systems that only handle text, never to keep secrets." },
      ],
    },
  },
  Tool,
};
