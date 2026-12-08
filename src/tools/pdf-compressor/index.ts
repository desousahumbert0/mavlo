import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "pdf-compressor",
    category: "pdf-tools",
    glyph: "PDF",
    slugs: { en: "pdf-compressor" },
    texts: {
      en: {
        name: "PDF Compressor",
        title: "PDF Compressor: Make PDF Files Smaller in Your Browser",
        metaDescription:
          "Reduce the size of a PDF with a lossless clean-up or by converting pages to compressed images. Compare sizes, check the result and download. Nothing is uploaded.",
        h1: "PDF Compressor",
        tagline: "Shrink a PDF on your device, with an honest report of what changed.",
      },
    },
    keywords: ["compress pdf", "reduce pdf size", "pdf compressor", "shrink pdf", "make pdf smaller", "pdf size", "optimize pdf", "pdf too large", "email pdf", "scanned pdf smaller"],
    related: ["split-pdf", "merge-pdf", "pdf-to-jpg"],
    flags: { new: true, popular: true },
    updated: "2026-10-12",
  },
  content: {
    en: {
      intro: [
        "A PDF that is too big to email or upload is a common nuisance, and the cause is usually images. This tool offers two ways to make a PDF smaller, explains what each one does to your document, and reports the real sizes before and after so that you can decide whether the result is worth using.",
        "Everything happens in your browser. Your document is never uploaded, which matters for contracts, invoices and identity scans. There is no promise of a target size: how much a file shrinks depends on what is inside it, and some files cannot be reduced much at all.",
      ],
      howTo: [
        "Drop a PDF onto the box, or choose one from your device.",
        "Choose a method. “Keep text” is a gentle clean-up. “Smaller file” converts every page to an image, which can shrink scans a lot but removes selectable text.",
        "For “Smaller file”, pick a resolution and a quality, then press Compress.",
        "Compare the original and new sizes. If the new file is smaller and valid, download it. If not, the tool tells you.",
      ],
      howItWorks: {
        paragraphs: [
          "Keep text rewrites the file's structure: it reloads the document and saves it again with its internal objects packed together and compressed. The pages, text, fonts, images and links are not changed, so nothing is lost. The saving is often small and sometimes zero, because most of a PDF's weight lies in images and fonts that this method does not touch. It helps mainly with files that were saved in an inefficient way.",
          "Smaller file works differently. It draws each page as a picture at the resolution you choose, compresses the picture as a JPEG at your quality setting and builds a new PDF from those pictures. That can reduce a scanned or photo-heavy document dramatically, because the pictures are recompressed. The cost is real: text is no longer selectable or searchable, links, forms and bookmarks disappear, and quality drops with lower settings. For a PDF made mostly of text, the result can even be larger than the original, because a picture of text takes more space than the text itself.",
          "After compressing, the tool reopens the new file and checks that it is a valid PDF with the same number of pages. If the new file is not smaller than the original, it says so and keeps the original. Password-protected PDFs cannot be processed, and very large documents use a lot of memory in the browser.",
        ],
        formula: "reduction % = (original size − new size) ÷ original size × 100\nSmaller file: each page → image (resolution, quality) → new PDF",
      },
      examples: [
        { title: "A scanned contract of 20 pages", body: "Smaller file at 150 dpi and quality 70 is a good first try. Scans are mostly pictures, so this is where the method helps most." },
        { title: "A text report exported from a word processor", body: "Keep text will usually save little. Smaller file may make the PDF bigger and removes text selection, so the tool will tell you when that happens." },
        { title: "A PDF just over an upload limit", body: "Try Keep text first. If it is still too large, use Smaller file and lower the resolution one step at a time." },
      ],
      useCases: [
        "Getting a scanned document under an email or portal size limit.",
        "Shrinking photo-heavy brochures and presentations.",
        "Cleaning up a PDF saved by a tool that writes inefficient files.",
        "Checking quickly how much a document could shrink before deciding what to do.",
      ],
      tips: [
        "Keep a copy of the original. Smaller file replaces text with pictures and cannot be undone.",
        "150 dpi is readable for most scans on screen. Use 200 dpi or more if the text must stay crisp, and 100 dpi or less when size matters most.",
      ],
      faqs: [
        { q: "Is my PDF uploaded?", a: "No. The file is processed in your browser and never leaves your device." },
        { q: "Can you guarantee a target size?", a: "No. The result depends on the content. A scan can shrink a great deal, while a text document may shrink little or not at all. The tool shows the real sizes so you can judge." },
        { q: "Why did my PDF get bigger?", a: "When a page is mostly text, turning it into a picture needs more space than the text did. In that case the tool reports that no reduction was achieved and does not offer the larger file." },
        { q: "Will the text still be selectable?", a: "With Keep text, yes. With Smaller file, no: pages become images, so text cannot be selected, searched or copied, and links and forms are lost." },
        { q: "Why was my PDF rejected?", a: "The most common reason is password protection. Remove the password first. A damaged file or one that is not really a PDF is also rejected." },
      ],
    },
  },
  Tool,
};
