import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
  "id": "pdf-to-png",
  "category": "pdf-tools",
  "glyph": "PNG",
  "slugs": {
    "en": "pdf-to-png"
  },
  "texts": {
    "en": {
      "name": "PDF to PNG",
      "title": "PDF to PNG: Convert PDF Pages to PNG Images",
      "metaDescription": "Convert PDF pages to sharp, lossless PNG images in your browser. Choose pages and resolution up to 300 dpi. Rendered locally, never uploaded.",
      "h1": "PDF to PNG Converter",
      "tagline": "Render PDF pages as sharp, lossless PNG images at the resolution you choose."
    }
  },
  "keywords": [
    "pdf to png",
    "convert pdf to png",
    "pdf to png converter",
    "pdf pages to png",
    "extract pdf pages as png",
    "pdf to image png"
  ],
  "related": [
    "pdf-to-jpg",
    "jpg-to-pdf",
    "split-pdf",
    "image-converter"
  ],
  "flags": {
    "new": true
  },
  "updated": "2026-12-22"
},
  content: { en: {
  "quickAnswer": "To convert PDF to PNG, drop your PDF here, choose the pages you need, keep PNG selected as the format, pick 150 dpi for screen use or 300 dpi for print, and press Convert. Each page becomes a separate lossless PNG image, rendered entirely in your browser, so your document is never uploaded.",
  "intro": [
    "Sometimes a PDF page needs to become a picture, and it needs to be a good one. PNG is the image format to choose when the page contains text, diagrams, tables, line art or a signature: because PNG is lossless, letters stay razor sharp and thin lines do not dissolve into the fuzzy halo that JPG compression leaves around them. This PDF to PNG converter renders each page you select as a PNG at the resolution you choose, ready for slides, documents, design tools and archives.",
    "The page is preset to PNG, so you only decide which pages and which resolution. Download the images one by one or as a ZIP. The rendering uses the same open-source engine that Firefox uses to display PDFs, and it runs entirely in your browser: contracts, statements and personal documents never leave your device."
  ],
  "howTo": [
    "Drop a PDF onto the box. The tool reads it locally and shows how many pages it has.",
    "Choose the pages: leave the box empty for all of them, or type a selection such as 1-3, 5, 8-end.",
    "Check that PNG is the selected format; it already is on this page.",
    "Pick a resolution: 150 dpi for screens and slides, 200 to 300 dpi for printing and small text.",
    "Press Convert and watch the progress page by page, then download the PNGs individually or as a ZIP."
  ],
  "howItWorks": {
    "paragraphs": [
      "A PDF page is a set of drawing instructions, text, shapes and embedded images, sized in points, where 72 points make an inch. To turn it into a PNG, the engine follows those instructions and paints the page onto a canvas at the resolution you selected, then saves the canvas as PNG. At 150 dpi an A4 page becomes roughly 1240 by 1754 pixels; at 300 dpi it becomes roughly 2480 by 3508, which is why higher resolutions produce both sharper and much heavier files.",
      "PNG is what makes this page different from the PDF to JPG converter. JPG compresses by approximation, which is efficient for photographs but blurs exactly the things documents are made of: black text on white, thin table borders, chart lines and small print. PNG compresses losslessly, so a rendered page is pixel-perfect and stays that way through every later save. The cost is size: a text page that is 150 KB as JPG at 150 dpi can be 600 KB or more as PNG, and pages containing large photographs grow further still.",
      "A few limits are worth knowing. The result is a picture, so text inside it can no longer be selected, searched or copied; if you need the text itself, use the PDF to Word or image to text tools instead. Transparent parts of a page are painted onto white. Password-protected PDFs cannot be opened. If a font is not embedded in the PDF, the engine substitutes a similar one, so such a page can differ slightly from what your usual viewer shows. Very large pages at very high resolutions are capped at about 40 million pixels per image to protect your browser's memory, and up to 200 pages can be converted in one run."
    ],
    "formula": "pixels = page size in points x dpi / 72   ·   A4 at 300 dpi is about 2480 x 3508 px"
  },
  "examples": [
    {
      "title": "A contract page for a slide deck",
      "body": "Convert just page 1 at 200 dpi. The PNG drops into a presentation with crisp text and no grey smudging around the letters, even when projected large."
    },
    {
      "title": "A chart or table that must stay exact",
      "body": "Financial tables and technical diagrams are where PNG earns its keep: grid lines stay one pixel wide and numbers stay legible, where a JPG would soften both."
    },
    {
      "title": "A signed page for your records",
      "body": "Render the signature page at 300 dpi as PNG. The signature's fine strokes are preserved losslessly, which matters if the image is ever compared with the original."
    },
    {
      "title": "Pages for a design or layout program",
      "body": "Many design tools place PNG more reliably than PDF. Converting the pages you need at 300 dpi gives the designer print-ready images without a round trip through a PDF editor."
    }
  ],
  "useCases": [
    "Placing PDF pages into presentations, documents and web pages as sharp images.",
    "Extracting charts, tables and diagrams without losing line quality.",
    "Creating faithful preview or thumbnail images of documents.",
    "Sending single pages to programs and platforms that accept images but not PDF.",
    "Archiving key pages, such as signed or stamped pages, as lossless images."
  ],
  "tips": [
    "Start at 150 dpi and only go higher if small text looks soft; PNG file size grows quickly with resolution.",
    "For pages that are mostly photographs, the PDF to JPG page will give you much smaller files with no visible difference.",
    "Convert long documents in groups of pages rather than all at once; each rendered page uses memory."
  ],
  "faqs": [
    {
      "q": "What is the difference between PDF to PNG and PDF to JPG?",
      "a": "Sharpness and size. PNG is lossless, so text, lines and diagrams stay exact, but files are larger. JPG is smaller and fine for photographic pages, but it slightly softens text and thin lines. This page defaults to PNG; the PDF to JPG page defaults to JPG."
    },
    {
      "q": "Which resolution should I choose for PNG?",
      "a": "150 dpi is enough for screens, slides and sharing. Use 200 to 300 dpi for printing, small text or pages you plan to zoom into. Beyond 300 dpi the files become very large with little visible gain."
    },
    {
      "q": "Can I convert only some pages of the PDF?",
      "a": "Yes. Type the pages you want in the pages box, for example 1-3, 5, 8-end, or leave it empty to convert every page, up to 200 at a time."
    },
    {
      "q": "Is my PDF uploaded to a server?",
      "a": "No. The pages are rendered by your own browser using the same engine Firefox uses, and the document never leaves your device. Nothing is stored when you close the page."
    },
    {
      "q": "Why is my PNG so large?",
      "a": "Lossless compression of a high-resolution page takes space, especially if the page contains photographs. Lower the resolution to 150 dpi, or use JPG for photographic pages, if size matters more than exactness."
    },
    {
      "q": "Can I get the text out of the PNG afterwards?",
      "a": "The PNG is a picture, so its text is not selectable. If you need editable text, convert the PDF with the PDF to Word tool, or run the PNG through the image to text tool to extract the words."
    }
  ]
} },
  Tool,
};
