import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "sign-pdf",
    category: "pdf-tools",
    glyph: "SIG",
    slugs: { en: "sign-pdf" },
    texts: {
      en: {
        name: "Sign PDF",
        title: "Sign PDF Online: Draw or Upload Your Signature",
        metaDescription: "Sign a PDF by drawing your signature or uploading an image of it. Place it on any page, resize it and download the signed file. Free, private, no upload.",
        h1: "Sign PDF",
        tagline: "Draw or upload your signature, place it on the page and download the signed PDF.",
      },
    },
    keywords: ["sign pdf", "sign pdf online", "add signature to pdf", "draw signature", "esign pdf", "signature on pdf", "fill and sign pdf", "free pdf signer", "upload signature", "put signature in pdf"],
    related: ["pdf-editor", "merge-pdf", "split-pdf"],
    flags: { new: true, popular: true },
    updated: "2026-12-14",
  },
  content: {
    en: {
      intro: [
        "Signing a document used to mean printing it, signing it by hand and scanning it again. With this tool you can do it on screen: draw your signature with a finger, a stylus or a mouse, or upload a photo of a signature on paper, drag it to the right place on any page of your PDF and download the signed file. It is a quick way to sign a contract, a form, a permission slip or a delivery note.",
        "Everything happens in your browser. The PDF and your signature are never uploaded, and nothing is stored when you close the page.",
      ],
      howTo: [
        "Drop your PDF onto the box. The first page appears.",
        "Create your signature: draw it on the pad and press Use this signature, or upload a picture of it and adjust how much of the paper is removed.",
        "Go to the right page, press Add signature to this page, then drag it into position and use the size slider.",
        "Press Download signed PDF. You can place several signatures, on one page or on every page.",
      ],
      howItWorks: {
        paragraphs: [
        "Your drawn signature is saved as a transparent PNG image, trimmed to its edges, so only the ink is placed over the document. If you upload a photo, the tool turns light paper pixels transparent and keeps the dark ink; the slider controls how strong that is, and you can recolour the ink to black, blue or red. Photograph a signature on plain white paper in good light for the cleanest result.",
        "The signature is added to the PDF as an image at the position and size you chose, measured on the page as it is displayed, so rotated pages are handled correctly. The rest of the document, including text, images and form fields, is kept as it was. The original file is not modified: you download a new one.",
        "This is a visual signature. It puts an image of your handwriting on the page, which is accepted for many everyday documents, but it is not a digital certificate signature. It does not cryptographically prove who signed or that the file was not changed afterwards. For contracts that require a qualified electronic signature, use a certified signing service.",
        ],
      },
      examples: [
        { title: "Signing a rental agreement", body: "Open the PDF, draw your signature, go to the last page and drag the signature onto the signature line." },
        { title: "Initialling every page", body: "Create a small signature, press Add to every page and reduce its size so it sits in the margin of each page." },
        { title: "Using a scanned signature", body: "Upload a photo of your signature on white paper, raise the paper-removal slider until the background disappears and place it." },
      ],
      useCases: [
        "Signing contracts, forms and permission slips without printing.",
        "Adding an approval signature to an invoice or a delivery note.",
        "Initialling every page of a document.",
        "Reusing the same signature quickly across several files.",
      ],
      tips: [
        "Draw the signature slightly larger than you need and then reduce it with the slider; it stays sharp.",
        "Check the final file by opening it in a PDF viewer before you send it.",
      ],
      faqs: [
        { q: "Is my PDF or my signature uploaded?", a: "No. Both stay in your browser and nothing is sent to a server." },
        { q: "Is this a legally valid signature?", a: "It is an image of your handwritten signature. Many everyday documents accept it, but it is not a digital certificate signature. For documents that require a qualified electronic signature, use a certified service." },
        { q: "Can I sign several pages?", a: "Yes. Add a signature on any page, or use Add to every page, then move or resize each one." },
        { q: "Will it work with a password-protected PDF?", a: "No. Remove the password first, then sign the file." },
        { q: "Does it change the rest of my PDF?", a: "No. The content stays as it was and the signature is added on top. You download a new file and your original is untouched." },
      ],
    },
  },
  Tool,
};
