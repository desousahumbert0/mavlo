import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "pdf-to-word",
    category: "pdf-tools",
    glyph: "DOC",
    slugs: { en: "pdf-to-word" },
    texts: {
      en: {
        name: "PDF to Word",
        title: "PDF to Word: Convert a PDF to an Editable DOCX",
        metaDescription: "Convert a text-based PDF into an editable Word document (.docx) in your browser. Keeps headings, paragraphs and bullet lists. No upload, no sign-up, free.",
        h1: "PDF to Word Converter",
        tagline: "Turn a PDF with text into an editable Word document, right in your browser.",
      },
    },
    keywords: ["pdf to word", "pdf to docx", "convert pdf to word", "pdf to word online", "pdf to doc", "editable pdf", "extract text from pdf", "pdf converter", "pdf to word free", "turn pdf into word"],
    related: ["docx-editor", "pdf-editor", "image-to-text"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "A PDF is built to look the same everywhere, which makes it hard to edit. This tool reads the text of a PDF and rebuilds it as a Word document you can change: headings become Word headings, lines become paragraphs, bullet points become lists and every PDF page starts on a new page. It works best on documents that are mostly text, such as letters, reports, articles and contracts.",
        "The conversion runs in your browser. Your PDF is not uploaded, no account is needed and the Word file is created on your device.",
      ],
      howTo: [
        "Drop a PDF onto the box. The conversion starts straight away.",
        "Wait while the pages are read; a progress bar shows how far it has got, and you can cancel.",
        "Read the summary, including how many pages had no text.",
        "Download the .docx file and open it in Word, LibreOffice or Google Docs to edit it.",
      ],
      howItWorks: {
        paragraphs: [
        "The tool asks the PDF engine for every piece of text on each page together with its position and font size. It joins pieces that sit on the same line, then joins lines into paragraphs when they are close together and the same size. Text noticeably larger than the body text becomes a heading, lines starting with a bullet symbol become list items, and a word split with a hyphen at the end of a line is joined back together.",
        "This is a text conversion, not a copy of the page layout. Pictures are not copied, tables come out as lines of text rather than real tables, and pages with several columns can have their lines mixed. Fonts, colours and exact spacing are replaced by a clean standard style. For the best result, choose a PDF made from a word processor, not a scan.",
        "A scanned PDF contains pictures of pages rather than text, so there is nothing to read. The tool tells you when that happens and leaves those pages blank. To read a scan, use the Image to Text tool, which runs optical character recognition. Password-protected PDFs must be unlocked first, and very large files are refused to protect your browser's memory.",
          "The conversion reads the text layer of the PDF page by page and rebuilds it as an editable Word document, placing paragraphs in reading order. A PDF stores positioned text fragments rather than paragraphs, so the converter has to judge where lines join and where columns split; simple documents come through almost perfectly, while dense multi-column layouts may need tidying. Scanned pages contain no text at all, only a picture of it, so they arrive in Word as images unless the scan was processed with OCR first.",
        ],
      },
      examples: [
        { title: "A report exported from a word processor", body: "Headings, paragraphs and bullet lists come across cleanly and can be edited straight away." },
        { title: "A two-page letter", body: "Each page becomes a page in Word, with the paragraphs rebuilt from the lines of the PDF." },
        { title: "A scanned form", body: "The tool reports that the pages have no selectable text. Use Image to Text instead to recognise the writing." },
        { title: "Reusing a report you only have as PDF", body: "Convert last quarter's PDF report, update the figures and the date in Word, and export a fresh PDF, instead of retyping ten pages." },
      ],
      useCases: [
        "Editing the text of a PDF you received without retyping it.",
        "Copying the content of a report into a Word document.",
        "Updating an old document when you no longer have the source file.",
        "Preparing text from a PDF for translation or proofreading.",
        "Turning a PDF form or letter into an editable document you can complete, correct and send back.",
      ],
      tips: [
        "If a table matters, check it after converting; you can rebuild it in the Word Document Editor.",
        "Convert only the pages you need: split the PDF first for a faster, cleaner result.",
        "Convert one representative page first and check the result before converting a long document; if the layout survives page one, it usually survives the rest.",
      ],
      faqs: [
        { q: "Is my PDF uploaded?", a: "No. The conversion happens in your browser and the file never leaves your device." },
        { q: "Will the layout look exactly like the PDF?", a: "No. The tool rebuilds text, headings and lists, not the exact layout. Pictures and tables are not reproduced." },
        { q: "Why are some pages blank?", a: "Those pages contain no selectable text, which usually means they are scanned images. Use Image to Text to read them." },
        { q: "Does it work with password-protected PDFs?", a: "No. Remove the password first, then convert the file." },
        { q: "What can I open the .docx with?", a: "Microsoft Word, LibreOffice Writer, Google Docs and most word processors." },
        { q: "Will the converted document look exactly like the PDF?", a: "Text and basic structure are preserved, and simple layouts come through very close. Exact fonts, precise spacing and complex tables or columns are approximations, because a PDF does not record them as editable structure. Expect a document that is easy to edit, not a pixel-perfect clone." },
      ],
    },
  },
  Tool,
};
