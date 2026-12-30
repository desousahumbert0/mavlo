import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "split-pdf",
    category: "pdf-tools",
    glyph: "✂",
    slugs: { en: "split-pdf" },
    texts: {
      en: {
        name: "Split PDF",
        title: "Split PDF: Extract Pages or Split by Range, Free & Private",
        metaDescription:
          "Extract pages from a PDF, split it by page ranges or into single pages, and download valid PDFs or a ZIP. Page order is kept. Runs in your browser, no upload.",
        h1: "Split PDF",
        tagline: "Pull out the pages you need, or cut a PDF into several files.",
      },
    },
    keywords: ["split pdf", "extract pages", "pdf splitter", "separate pdf", "divide pdf", "cut pdf", "remove pages", "pdf pages", "page range", "pdf extract"],
    related: ["merge-pdf", "pdf-compressor", "pdf-to-jpg"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "Sometimes you need only a few pages of a long PDF: the signature page of a contract, one chapter of a report, or a single invoice from a monthly bundle. This tool extracts the pages you choose into a new PDF, or cuts a document into several files, in whatever way suits you.",
        "It works in your browser, so your document is never uploaded. The original file is not changed, and every result is checked to be a valid PDF before you can download it.",
      ],
      howTo: [
        "Drop a PDF onto the box. Its number of pages is shown.",
        "Choose what to do: extract pages into one file, split by ranges, split every few pages, or split into single pages.",
        "For ranges, type the pages, for example 1-3, 5, 8-end. Use “end” for the last page.",
        "Press Split, then download each file or all of them in one ZIP.",
      ],
      howItWorks: {
        paragraphs: [
          "The tool reads the PDF, copies the pages you ask for into a new document and saves it. Pages are copied as they are, so text stays selectable and images keep their quality. Pages come out in the order you type them: asking for “5, 1-2” gives page 5 first, then pages 1 and 2. A page that is listed twice is kept once.",
          "There are four ways to split. Extract pages makes one PDF from the pages you list. Split by ranges makes one file for every range you list, so “1-3, 4-6, 7-end” gives three files. Every N pages cuts the document into equal parts of N pages, with a shorter last part if needed. Each page separately makes one file per page.",
          "Page copying keeps the content of pages but not features that belong to the whole document. Bookmarks, an outline, and form data tied to the document are not carried over, and a link that points to a page that is no longer in the file will not work. Password-protected PDFs cannot be processed. Before offering a download, the tool opens each new file again and checks that it is a valid PDF with the expected number of pages.",
          "Splitting copies the pages you select into a new PDF without re-encoding them, so text stays searchable and images keep their quality, exactly as with merging. Extracting every page as its own file is handy for uploads that accept one page at a time, while extracting a range keeps a chapter or a signed section together. Bookmarks and document-level features from the original are not carried into the parts.",
        ],
        formula: "1-3, 5, 8-end → pages 1, 2, 3, 5, 8 … last, in that order",
      },
      examples: [
        { title: "Only the signature page of a 40-page contract", body: "Choose Extract pages and type 40. You get a one-page PDF with the last page of the document." },
        { title: "A report split by chapter", body: "Choose Split by ranges and type 1-12, 13-30, 31-end to get one file per chapter." },
        { title: "A scan of many single-page letters", body: "Choose Each page separately and download all of them as a ZIP." },
        { title: "One chapter for the study group", body: "Extract pages 34 to 51 of a 300-page manual into their own PDF and share just that chapter, instead of sending the whole book." },
      ],
      useCases: [
        "Sending only the relevant pages of a large document.",
        "Separating a combined scan into individual documents.",
        "Splitting a long file to get under an upload size limit.",
        "Pulling out a page to sign or to attach to another document.",
        "Separating a combined invoice pack from a supplier into one PDF per invoice for your records.",
      ],
      tips: [
        "To remove pages instead, extract the ones you want to keep, for example 1-4, 7-end to drop pages 5 and 6.",
        "Use Merge PDF afterwards to put pieces from different files back together in a new order.",
        "If you need the same pages often, note the page range in the file name, such as contract-pages-4-6.pdf, so you can find the part again later.",
      ],
      faqs: [
        { q: "Is my PDF uploaded?", a: "No. The document is split in your browser and never leaves your device." },
        { q: "Is the page order kept?", a: "Yes. Pages appear in the order you type them. A range such as 3-5 keeps its natural order." },
        { q: "How do I write the page ranges?", a: "Separate items with commas. Use a hyphen for a range and the word end for the last page, for example 1-3, 7, 10-end." },
        { q: "Will the quality or the text change?", a: "No. Pages are copied without being converted or recompressed, so text, images and layout stay as they are." },
        { q: "Why can I not open my PDF?", a: "The most common reason is password protection. Remove the password first. A damaged file, or one that is not really a PDF, is also rejected." },
        { q: "Will the split files be smaller than the original?", a: "Roughly in proportion to the pages they contain, since pages are copied as they are. Shared fonts and images can make the total of all parts slightly larger than the original file." },
      ],
    },
  },
  Tool,
};
