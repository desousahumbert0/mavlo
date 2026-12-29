import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "barcode-generator",
    category: "generators",
    glyph: "|||",
    slugs: { en: "barcode-generator" },
    texts: {
      en: {
        name: "Barcode Generator",
        title: "Barcode Generator: Code 128, EAN-13, Code 39, UPC",
        metaDescription:
          "Create barcodes free in your browser: Code 128, EAN-13, Code 39 and UPC with automatic check digits. Download as PNG or SVG. No upload, no watermark.",
        h1: "Barcode Generator",
        tagline: "Code 128, EAN-13, Code 39 and UPC barcodes with correct check digits, ready to download.",
      },
    },
    keywords: [
      "barcode generator",
      "create barcode",
      "make a barcode",
      "ean-13 barcode generator",
      "code 128 generator",
      "upc barcode generator",
      "code 39 generator",
      "free barcode maker",
      "barcode png download",
    ],
    related: ["qr-code-generator", "qr-code-scanner", "password-generator"],
    flags: { new: true },
    updated: "2026-12-29",
  },
  content: {
    en: {
      quickAnswer:
        "To create a barcode, choose the format — Code 128 for general text, EAN-13 or UPC for retail products, Code 39 for industry — type the value, and download the barcode as PNG or SVG. For EAN-13 you can enter 12 digits and the check digit is calculated and added for you; for UPC, enter 11 digits. The barcode is drawn in your browser, and the PNG is rendered at three times display size so it stays sharp in print.",
      intro: [
        "This barcode generator creates the four formats that cover almost every everyday job: Code 128 for labels, tickets and internal tracking, EAN-13 for products sold in most of the world, UPC for products sold in the United States and Canada, and Code 39 for industry, logistics and libraries. Pick a format, type the value and the barcode updates as you type, with size and colour controls for labels and documents.",
        "The detail that separates a working barcode from a picture of one is the check digit. EAN-13 and UPC end in a digit calculated from all the others, and scanners reject codes where it is wrong. Here you can type the short form — 12 digits for EAN-13, 11 for UPC — and the correct check digit is worked out and appended automatically; if you type the full code, the digit is verified and you are told when it does not match.",
      ],
      howTo: [
        "Choose the barcode format: Code 128, EAN-13, Code 39 or UPC, depending on where the barcode will be scanned.",
        "Type the text or number to encode. For EAN-13 enter 12 digits (the check digit is added) or the full 13; for UPC enter 11 or the full 12.",
        "Adjust the bar width, height and colours if the barcode is going on a label or a coloured background.",
        "Download the barcode as a PNG for documents and printing, or as an SVG for design tools and scaling without limits.",
      ],
      howItWorks: {
        paragraphs: [
          "Each format encodes characters as patterns of wide and narrow bars and spaces, with start and stop marks so a scanner can read in either direction. Code 128 packs letters, numbers and symbols densely and adds its own internal checksum. Code 39 encodes capital letters, numbers and a few symbols with a simpler, more tolerant pattern. EAN-13 and UPC are numbers-only formats for retail: the first digits identify the country or numbering system, the next block identifies the company, then the product, and the last digit is the check digit.",
          "The check digit is computed with a weighted sum: for EAN-13, digits in odd positions count once and digits in even positions count three times; the check digit is whatever makes the total a multiple of ten. UPC uses the same idea with the weights swapped. This generator does that arithmetic for you and validates full codes, which is why a code produced here scans instead of beeping an error at the till.",
          "Downloads are drawn from the same vector description as the preview. The SVG is the true vector barcode and scales to any size without losing sharpness, ideal for packaging and design software. The PNG is rendered at three times the on-screen size, which is enough resolution for labels, documents and office printing.",
        ],
        formula: "EAN-13 check digit: (10 − (sum of digits weighted 1,3,1,3… mod 10)) mod 10\nUPC check digit: (10 − (sum of digits weighted 3,1,3,1… mod 10)) mod 10",
      },
      examples: [
        { title: "An EAN-13 for a product you sell", body: "Your GS1 company prefix plus your product number make the first 12 digits. Type those 12 digits, the generator adds the check digit, and the resulting barcode is the one to send to your label printer." },
        { title: "Code 128 labels for stock boxes", body: "Encode your internal reference, such as BOX-2026-014, in Code 128. It accepts mixed letters, numbers and symbols and stays compact even for long references." },
        { title: "Code 39 for asset tags", body: "Facilities and IT teams label equipment with Code 39 because almost every scanner and many label printers support it natively, including the printer's own built-in fonts." },
        { title: "A UPC for a North American listing", body: "Marketplaces in the US and Canada ask for a UPC. Enter the 11 digits of your assigned number and download the completed 12-digit barcode as SVG for your packaging artwork." },
      ],
      useCases: [
        "Creating retail barcodes for products, with the check digit calculated correctly.",
        "Printing warehouse, stockroom and asset labels in Code 128 or Code 39.",
        "Adding barcodes to invoices, tickets, membership cards and event passes.",
        "Producing a barcode image for packaging drafts and marketplace listings.",
        "Testing how a code scans before committing to a print run.",
      ],
      tips: [
        "Keep a quiet zone: scanners need clear space around the barcode, at least the width of several bars on each side. The generator adds a margin — do not crop it away.",
        "Black bars on white give the most reliable scans. Coloured barcodes can work, but avoid red bars (invisible to many scanner lasers) and low-contrast combinations.",
        "For EAN-13 and UPC you need a legitimately assigned company prefix from GS1 for products you sell; a made-up number will collide with someone else's product.",
      ],
      faqs: [
        { q: "Which barcode format should I use?", a: "For products sold in shops, EAN-13 (most of the world) or UPC (United States and Canada), using a number assigned through GS1. For labels, tickets, stock and anything internal, Code 128 is the most flexible. Code 39 is the simple, widely supported option for industry and asset tags." },
        { q: "How does the check digit work?", a: "EAN-13 and UPC end in a digit calculated from all the previous digits with a weighted sum, so scanners can detect misreads. Enter 12 digits for EAN-13 or 11 for UPC and the generator adds it; enter the full code and it is verified for you." },
        { q: "Can I sell products with a barcode made here?", a: "The barcode image itself is correct, but the number inside it must be yours: retail barcodes encode a company prefix assigned by GS1, the organisation that keeps numbers unique worldwide. Inventing a number risks duplicating another product's code." },
        { q: "PNG or SVG — which should I download?", a: "SVG for design work, packaging and anything that will be scaled or printed professionally, because it is a true vector. PNG for documents, web pages and office printing; it is rendered at three times display size so it stays sharp." },
        { q: "Will the barcode scan from a screen or printout?", a: "Yes, if it is shown large enough and not distorted. Print it at the size generated or larger, keep the white margin around it, and test with a phone barcode app before a big print run." },
        { q: "Is the value I encode sent anywhere?", a: "No. The barcode is generated by a library running in your own browser. Product numbers and internal references never leave your device." },
      ],
    },
  },
  Tool,
};
