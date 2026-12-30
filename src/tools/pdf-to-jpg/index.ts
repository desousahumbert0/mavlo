import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "pdf-to-jpg",
    category: "pdf-tools",
    glyph: "JPG",
    slugs: { en: "pdf-to-jpg" },
    texts: {
      en: {
        name: "PDF to JPG",
        title: "PDF to JPG: Convert PDF Pages to Images Online",
        metaDescription:
          "Turn PDF pages into JPG or PNG images. Choose the pages, resolution and quality, then download single images or a ZIP. Rendered in your browser, never uploaded.",
        h1: "PDF to JPG Converter",
        tagline: "Render PDF pages as JPG or PNG images, at the resolution you choose.",
      },
    },
    keywords: ["pdf to jpg", "pdf to jpeg", "pdf to png", "pdf to image", "convert pdf", "pdf pages to images", "pdf screenshot", "extract pages as images", "pdf converter"],
    related: ["pdf-to-png", "split-pdf", "jpg-to-pdf", "image-converter"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "A PDF page is not a picture, but sometimes you need it as one: to put a page on a slide, to post a document as an image, or to send a page to a program that only accepts JPG or PNG. This converter renders the pages you choose into images at a resolution of your choice and lets you download them one by one or as a ZIP.",
        "The rendering happens in your browser using the same open-source engine that Firefox uses to display PDFs. The document is never uploaded, and nothing is stored once you close the page.",
      ],
      howTo: [
        "Drop a PDF onto the box. The number of pages is shown.",
        "Choose the pages. Leave the box empty for all pages, or type a selection such as 1-3, 5, 8-end.",
        "Pick JPG or PNG, a resolution and, for JPG, a quality.",
        "Press Convert. A progress bar shows each page, and you can cancel. Download images individually or as a ZIP.",
      ],
      howItWorks: {
        paragraphs: [
          "A PDF describes pages with text, shapes and pictures at a fixed size measured in points, where 72 points make an inch. To make an image, the engine draws the page onto a canvas at the resolution you choose and the canvas is saved as JPG or PNG. At 72 dpi, an A4 page is about 595 by 842 pixels. At 150 dpi it is about 1240 by 1754, and at 300 dpi about 2480 by 3508.",
          "Resolution decides sharpness and file size. 100 to 150 dpi is enough for viewing on screen, and 200 to 300 dpi suits printing and small text. Large pages at high resolution need a lot of memory, so the tool limits the size of a single image to about 40 million pixels and lowers the resolution for oversized pages instead of failing.",
          "JPG makes smaller files and is best for pages with photographs. PNG is lossless and sharper for text and diagrams, but files are larger. Transparent areas are drawn on white. The result is a picture: text in it can no longer be selected. Password-protected PDFs cannot be opened. Fonts that are not embedded in a PDF are replaced by similar ones, so such a page can look slightly different from how it looks in your usual PDF viewer.",
          "Each page is rendered at the resolution you choose and saved as a JPG image, so the result looks exactly like the page on screen. Higher resolution means larger, sharper images and bigger files: around 150 DPI suits sharing and slides, while 300 DPI is the setting to pick if the image will be printed. Text in the JPG is part of the picture and is no longer selectable or searchable, unlike in the PDF.",
        ],
        formula: "pixels = page size in points × dpi ÷ 72\nA4 at 150 dpi ≈ 1240 × 1754 px",
      },
      examples: [
        { title: "One page of a report for a presentation", body: "Type the page number, choose PNG at 150 dpi and download a sharp image to place on a slide." },
        { title: "A whole brochure for sharing as pictures", body: "Leave the pages box empty, choose JPG at 100 dpi and quality 80, and download all pages as a ZIP." },
        { title: "A page you want to print as a photo", body: "Choose JPG at 300 dpi and quality 90 to keep fine detail." },
        { title: "One page for a slide deck", body: "Convert page 6 of a report to a high-resolution JPG and drop it into a presentation, instead of screenshotting the PDF viewer with its toolbars." },
      ],
      useCases: [
        "Putting PDF pages into slides, documents and websites as images.",
        "Sharing a page on platforms that do not accept PDF files.",
        "Creating thumbnails or previews of documents.",
        "Sending pages to programs that only open JPG or PNG.",
        "Making preview images of a document's pages for a website, a listing or a social post.",
      ],
      tips: [
        "Start with 150 dpi. Raise it only if the text looks soft, because file sizes and processing time grow quickly.",
        "To go the other way, use the JPG to PDF tool to put images back into a PDF.",
        "Convert only the pages you need: a 100-page document at 300 DPI makes a hundred large images and a long wait.",
      ],
      faqs: [
        { q: "Is my PDF uploaded?", a: "No. The pages are rendered in your browser and the document never leaves your device." },
        { q: "How do I choose specific pages?", a: "Type them in the pages box, separated by commas, for example 1-3, 5, 8-end. Leave it empty for all pages." },
        { q: "Which resolution should I use?", a: "100 to 150 dpi is good for screens. Use 200 to 300 dpi for printing or when small text must stay crisp. Higher values make larger images and take longer." },
        { q: "Why does a page look different from my PDF viewer?", a: "If a font is not embedded in the PDF, the engine replaces it with a similar one. Pages with embedded fonts look the same." },
        { q: "Can I convert a long PDF?", a: "Yes, up to 200 pages at a time. Each page takes memory and time, so for long documents convert them in groups." },
        { q: "Why does the JPG look softer than the PDF?", a: "A PDF page is drawn from text and vectors at whatever size you view it, while a JPG is a fixed grid of pixels. If it looks soft, raise the resolution and convert again; the original page can be rendered as large as you need." },
      ],
    },
  },
  Tool,
};
