import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "image-to-text",
    category: "image-tools",
    glyph: "OCR",
    slugs: { en: "image-to-text" },
    texts: {
      en: {
        name: "Image to Text (OCR)",
        title: "Image to Text: Extract Text From Images With OCR",
        metaDescription:
          "Extract text from a photo, scan or screenshot with OCR in your browser. English plus Spanish, French, German, Portuguese and Italian. Copy or download the text.",
        h1: "Image to Text (OCR)",
        tagline: "Turn text in a picture into text you can copy. The image stays on your device.",
      },
    },
    keywords: ["ocr", "image to text", "extract text", "picture to text", "photo to text", "scan to text", "text from image", "read text", "tesseract", "screenshot to text", "jpg to text", "png to text"],
    related: ["qr-code-scanner", "word-counter", "image-converter"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "Optical character recognition, or OCR, reads the letters in a picture and gives them back as text you can copy, edit and search. Use it on a photo of a page, a scanned document, a screenshot or a sign, and you can paste the words into a document instead of typing them again.",
        "The recognition runs inside your browser with an open-source engine, so the picture itself is never uploaded. The first time you use it, the engine and the data for your chosen language have to be downloaded, which takes a little while and a few megabytes.",
      ],
      howTo: [
        "Choose the language of the text in the picture. English is selected by default.",
        "Drop an image onto the box, or choose a file. JPG, PNG and WebP work.",
        "Press Extract text. A progress bar shows the steps. You can cancel at any time.",
        "Read the result, fix any mistakes in the box, then copy the text or download it as a .txt file.",
      ],
      howItWorks: {
        paragraphs: [
          "The tool uses Tesseract, a well-known open-source OCR engine compiled to run in a browser. It finds lines of text in the picture, splits them into characters and words, and chooses the most likely letters using a language model. Because the model is specific to a language, picking the right language matters: a Spanish page read as English will lose its accents and many of its words.",
          "The engine program and the language data are fetched on first use from a public content delivery network (jsDelivr), and your browser may keep them for next time. Your image is not sent there: only the engine files are downloaded, and the recognition happens on your device. Languages other than English each add their own download of a few megabytes, and recognition of a full page can take from several seconds to a minute on a slow phone.",
          "OCR is never perfect, and the result may contain mistakes, so always check it. Clean, well-lit, straight, high-contrast printed text works best. Handwriting, decorative fonts, very small print, curved pages, noisy backgrounds and low-resolution images produce poorer results. The confidence figure shown is the engine's own estimate, not a guarantee. Only the languages listed here are offered; others, such as Chinese, Japanese or Arabic, exist for the engine but need larger downloads and are not included in this tool.",
          "The text recognition (OCR) runs a neural network in your browser that studies the shapes of letters in the image and reconstructs the words. Accuracy depends far more on the input than on the engine: straight, evenly lit text on a plain background reads almost perfectly, while handwriting, curved text on packaging and photos taken at an angle drop letters or swap similar characters such as 0 and O. Proofread anything that matters, especially numbers.",
        ],
        formula: "image → find text lines → recognise characters (language model) → text",
      },
      examples: [
        { title: "A photo of a printed page", body: "Photograph the page flat and in good light, choose its language and extract the text. Then fix any small errors in the box before copying." },
        { title: "A screenshot with text you cannot select", body: "Upload the screenshot to copy a paragraph, an error message or a table of numbers as text." },
        { title: "A scanned letter", body: "Use a scan of at least 200 to 300 dots per inch for the clearest result, and download the text as a .txt file." },
        { title: "Minutes from a photographed page", body: "Photograph the signed minutes of a meeting, extract the text, and paste it into the shared document instead of typing three pages by hand." },
      ],
      useCases: [
        "Copying text out of screenshots, photos and scanned pages.",
        "Making old printed documents searchable and editable.",
        "Saving the text of a sign, a menu or a label you photographed.",
        "Pulling quotes and figures from an image to paste into notes.",
        "Copying the text of a poster, a label or an error message that you cannot select directly.",
      ],
      tips: [
        "Straighten and crop the picture so the text fills most of the frame before uploading it.",
        "If the result is poor, try a sharper or larger image, check that the language is right, and avoid shadows and glare.",
        "Crop the image to just the text block before running it: removing logos, borders and background clutter noticeably improves the result.",
      ],
      faqs: [
        { q: "Is my image uploaded?", a: "No. The recognition runs in your browser. Only the OCR engine and language files are downloaded the first time you use the tool." },
        { q: "How accurate is it?", a: "It depends on the picture. Clean printed text in a good photograph is usually read well, but results can contain errors, especially with handwriting, small print or poor lighting. Always check important text." },
        { q: "Which languages are supported?", a: "English, Spanish, French, German, Portuguese and Italian. Each language needs its own data, which is downloaded when you first choose it." },
        { q: "Why is it slow the first time?", a: "The engine and the language data have to be downloaded before the first recognition. Your browser may keep them, so later runs can be quicker." },
        { q: "Can it read handwriting?", a: "Not reliably. The engine is designed for printed text, and handwriting usually gives poor results." },
        { q: "Why did it get some words wrong?", a: "OCR reads shapes, not meaning, so worn print, unusual fonts and low contrast confuse it. A straighter, sharper, higher-contrast photo fixes most errors; always check figures and names character by character." },
      ],
    },
  },
  Tool,
};
