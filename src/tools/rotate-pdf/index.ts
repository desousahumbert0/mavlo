import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "rotate-pdf",
    category: "pdf-tools",
    glyph: "⟳",
    slugs: { en: "rotate-pdf" },
    texts: {
      en: {
        name: "Rotate PDF",
        title: "Rotate PDF: Turn Pages Left or Right Online",
        metaDescription:
          "Rotate PDF pages free in your browser. Turn single pages or the whole document 90, 180 or 270 degrees and save it permanently. No upload, no watermark.",
        h1: "Rotate PDF Pages",
        tagline: "Fix sideways and upside-down PDF pages for good, one page or all of them, on your device.",
      },
    },
    keywords: [
      "rotate pdf",
      "rotate pdf pages",
      "turn pdf sideways",
      "pdf page upside down",
      "rotate pdf online",
      "fix pdf orientation",
      "rotate one page in pdf",
    ],
    related: ["pdf-editor", "split-pdf", "merge-pdf", "pdf-to-jpg"],
    flags: { new: true },
    updated: "2026-12-29",
  },
  content: {
    en: {
      quickAnswer:
        "To rotate a PDF, drop the file here, use the left and right arrows under each page that faces the wrong way (or the Rotate all buttons when the whole document is sideways), and press Download rotated PDF. The rotation is written into the saved file itself, so the pages stay the right way up in every reader, on every device, forever. Nothing is uploaded.",
      intro: [
        "Scanners, phone cameras and merged files all produce the same annoyance: a PDF where some pages are sideways or upside down. Many readers let you turn the view on screen, but that fix lives only in that reader — send the file to someone else and the pages are wrong again. This tool changes the rotation stored inside the PDF itself, so the corrected orientation travels with the file.",
        "Every page is shown as a preview, so you can see exactly which pages need turning: a scanned contract with one landscape table, a batch of receipts photographed at odd angles, a chapter merged in the wrong orientation. Rotate pages one by one, rotate the whole document with a single button when everything is off by the same amount, and download the result knowing it was checked page by page before it is saved.",
      ],
      howTo: [
        "Drop your PDF onto the box, or choose it from your device with the file picker.",
        "Look at the page previews and find the pages that face the wrong way.",
        "Use the left and right arrows under a page to turn it 90 degrees at a time, or the Rotate all buttons when every page needs the same turn. The number under each preview shows its final orientation.",
        "Press Download rotated PDF and save the corrected file. Your original PDF is never modified.",
      ],
      howItWorks: {
        paragraphs: [
          "Every PDF page carries a rotation value of 0, 90, 180 or 270 degrees that tells readers how to display it. This tool reads that value for each page, adds the turns you choose, and writes the new value back into the file. The page content — text, images, fonts and vectors — is not redrawn, re-encoded or compressed again, so the rotated PDF is identical to the original in quality and almost identical in size.",
          "That is also why rotating here is different from turning the view in a reader program. A reader's rotate-view command changes only what you see in that window; the file still says the page is sideways. Changing the stored rotation changes the file, so the correction holds in other readers, in browsers, on phones and when the document is printed.",
          "Some pages arrive already rotated — a common case is a landscape page stored with a 90-degree rotation so it displays upright. The previews show pages the way readers display them, and the number under each preview is the final stored orientation after your turns, so what you see is exactly what the saved file will show.",
        ],
        formula: "New orientation = stored orientation + your turns (90° steps, wrapping at 360°)",
      },
      examples: [
        { title: "A scanned document with sideways pages", body: "The scanner fed two pages through rotated. Turn just those two previews 90 degrees right and the whole document reads straight through, in any reader." },
        { title: "One landscape table in a portrait report", body: "A wide table was added sideways so it could fit the page. Rotate only that page and it opens the right way up when someone reaches it." },
        { title: "Phone photos saved as an upside-down PDF", body: "Photos taken with the phone held the other way round often end up inverted in a PDF. Rotate all right twice (or left twice) and every page flips 180 degrees at once." },
        { title: "A merged file with mixed orientations", body: "After merging files from different sources, walk the previews and fix each page individually; pages that are already correct keep their stored orientation untouched." },
      ],
      useCases: [
        "Correcting scanned documents whose pages came out sideways or upside down.",
        "Fixing a single landscape page inside an otherwise portrait document.",
        "Preparing PDFs for printing, so every page comes out the right way up.",
        "Tidying merged PDFs assembled from files with different orientations.",
        "Making a PDF read correctly on phones and e-readers that lack a rotate-view option.",
      ],
      tips: [
        "Rotating here is permanent and lossless: if you rotate a page by mistake, rotate it back or re-open the original file — nothing in the page content can be damaged.",
        "If the whole document is wrong by the same amount, Rotate all is faster than fixing pages one by one.",
        "A page that looks upright in the preview but prints sideways usually has the opposite problem: rotate it 360 degrees in steps here (four right turns) is pointless — instead check the printer's own orientation setting.",
      ],
      faqs: [
        { q: "Is the rotation permanent?", a: "Yes. The rotation is written into the saved PDF file, not just your view of it, so the pages display the right way up in every reader and on every device. Your original file is not changed; you download a new, corrected copy." },
        { q: "Does rotating a PDF reduce its quality?", a: "No. Only the rotation value of each page changes. Text, images and vectors are not re-encoded or compressed, so quality and content are exactly as in the original, and the file size barely moves." },
        { q: "Can I rotate just one page of a PDF?", a: "Yes. Each page preview has its own left and right arrows, and pages you do not touch keep their existing orientation. The Rotate all buttons are there for documents where every page needs the same turn." },
        { q: "What rotations are possible?", a: "Pages turn in 90-degree steps: 90, 180 or 270 degrees, left or right. PDF stores orientation in quarter turns only, so a page cannot be rotated by a small angle like 5 degrees — that would mean redrawing the page, which is a job for an image editor." },
        { q: "Why does my PDF look fine here but sideways somewhere else?", a: "Some readers auto-rotate pages for viewing based on their content. The stored orientation is what travels with the file; the previews here show the stored orientation, and the number under each preview tells you the exact value that will be saved." },
        { q: "Are my files uploaded to a server?", a: "No. The PDF is read, rotated and saved by your own browser, on your device. Contracts, invoices and personal documents never leave your machine." },
      ],
    },
  },
  Tool,
};
