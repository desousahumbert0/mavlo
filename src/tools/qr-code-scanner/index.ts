import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "qr-code-scanner",
    category: "image-tools",
    glyph: "QR",
    slugs: { en: "qr-code-scanner" },
    texts: {
      en: {
        name: "QR Code Scanner",
        title: "Scan a QR Code From an Image: QR Code Scanner Online",
        metaDescription:
          "Upload a picture or screenshot and read the QR code in it. See the link, Wi-Fi details or text before you decide what to do. Nothing is uploaded or opened for you.",
        h1: "Scan a QR Code From an Image",
        tagline: "Read QR codes from an image, and see what is inside before you open anything.",
      },
    },
    keywords: ["qr scanner", "qr reader", "scan qr code", "read qr code", "qr code from image", "qr from screenshot", "decode qr", "qr decoder", "scan image", "barcode reader"],
    related: ["qr-code-generator", "image-to-text", "image-converter"],
    flags: { new: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "A QR code can hide a web address, a Wi-Fi password, a contact card or just some text, and the camera on your phone usually opens it straight away. This scanner works from a picture instead: upload a photo or a screenshot that contains a QR code and it shows you what the code contains, without opening anything.",
        "That pause is useful. QR codes are sometimes used to send people to fake websites, so seeing the full address first, and choosing for yourself whether to visit it, is safer. The image is read inside your browser and is never uploaded.",
      ],
      howTo: [
        "Drop an image onto the box, or choose a file. A photo, a screenshot or a saved picture all work.",
        "Wait a moment while the image is read. The preview appears and the tool looks for QR codes.",
        "Read what the code contains. Links, Wi-Fi details, emails, phone numbers and contact cards are labelled and split into their parts.",
        "Copy the text. If it is a web link, the “Open link” button visits it only when you press it.",
      ],
      howItWorks: {
        paragraphs: [
          "The tool first asks your browser's built-in barcode detector to look for QR codes, which is fast and handles several codes in one picture. Not every browser has that detector, so when it is missing or finds nothing, the image is searched with a small software decoder that runs in your browser. It tries the picture at a few sizes and also tries inverted colours, because some codes are printed light on dark.",
          "The result is only text. The tool recognises common formats: web addresses, Wi-Fi settings in the WIFI: format, mailto: and tel: links, text messages, contact cards (vCard) and geographic locations. Anything else is shown as plain text. Nothing is opened automatically, and only links that start with http or https can be opened, and only after you press the button.",
          "Reading depends on picture quality. A code that is blurred, tiny, cut off, curved, reflected or badly lit may not be found, and a decoder can occasionally miss a code that a phone camera would read. If a code is not found, try a sharper or larger image, crop closer to the code, or photograph it straight on.",
          "The scanner reads QR codes from an image or your camera entirely in your browser: the picture is analysed locally and the code's contents are shown as text, so a suspicious link can be read before it is opened. That preview is the safe way to handle codes found in public places, because a sticker can hide a payment or phishing address under a genuine-looking label. Nothing you scan is sent anywhere or kept.",
        ],
        formula: "image → find QR pattern → decode text → show it (nothing is opened for you)",
      },
      examples: [
        { title: "A QR code in a screenshot", body: "Take a screenshot of the code, upload it here and read the address it points to before deciding to visit it." },
        { title: "A Wi-Fi QR code on a router", body: "Photograph it, upload the picture and the network name and password are shown, so you can type them on a device that cannot scan." },
        { title: "A code on a flyer", body: "Upload a straight-on photo of the flyer. If the link looks odd or the address is shortened, you can decide not to open it." },
        { title: "Checking a code on a parking meter", body: "Scan the code with this tool first and read the address it contains: if it is not the council's real payment page, do not enter card details." },
      ],
      useCases: [
        "Checking where a QR code leads before visiting it.",
        "Reading codes from screenshots, PDFs and saved images on a computer without a phone camera.",
        "Recovering a Wi-Fi password from a saved QR image.",
        "Copying the text of a code that you cannot scan with a camera.",
        "Recovering the text, link or Wi-Fi details from a QR code printed in a photo or a screenshot.",
      ],
      tips: [
        "Treat codes from unknown sources with care. Look at the full address and the domain name before opening a link.",
        "For the best chance of a successful read, use a sharp, well-lit image in which the code fills a good part of the picture.",
        "If a code will not scan, straighten the image, crop closer to the code and make sure it is not mirrored, as codes photographed through glass sometimes are.",
      ],
      faqs: [
        { q: "Is my image uploaded?", a: "No. The picture is read inside your browser and never leaves your device." },
        { q: "Why did it not find my QR code?", a: "The picture may be too blurry, small, dark, tilted or partly hidden. Try a clearer image, crop closer to the code, or photograph it straight on in good light." },
        { q: "Does the tool open links by itself?", a: "No. It only shows the content. You can press “Open link” for web addresses, and links of other kinds are never opened from here." },
        { q: "Can it read barcodes too?", a: "No. This tool reads QR codes only." },
        { q: "Can it read more than one QR code in a picture?", a: "If your browser has the built-in barcode detector it can list several codes. Otherwise the fallback decoder reads the first code it finds." },
        { q: "Is it safe to scan an unknown QR code here?", a: "Yes, in the sense that scanning only reads the contents and shows them to you as text; nothing opens automatically. What you do with a link afterwards is your choice, so read the address carefully before visiting it." },
      ],
    },
  },
  Tool,
};
