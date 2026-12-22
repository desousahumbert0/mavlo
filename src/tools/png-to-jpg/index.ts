import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
  "id": "png-to-jpg",
  "category": "image-tools",
  "glyph": "P>J",
  "slugs": {
    "en": "png-to-jpg"
  },
  "texts": {
    "en": {
      "name": "PNG to JPG",
      "title": "PNG to JPG Converter: Make PNG Files Smaller",
      "metaDescription": "Convert PNG to JPG free in your browser and shrink photos and screenshots by up to 90%. Batch conversion, ZIP download, no upload and no watermark.",
      "h1": "PNG to JPG Converter",
      "tagline": "Make PNG photos and screenshots far smaller by converting them to JPG."
    }
  },
  "keywords": [
    "png to jpg",
    "png to jpeg",
    "convert png to jpg",
    "png to jpg converter",
    "change png to jpg",
    "make png smaller"
  ],
  "related": [
    "image-converter",
    "jpg-to-png",
    "image-compressor",
    "webp-to-jpg"
  ],
  "flags": {
    "new": true
  },
  "updated": "2026-12-22"
},
  content: { en: {
  "quickAnswer": "To convert PNG to JPG, drop your .png file here, keep JPG selected, choose a quality around 85 to 90, and press Convert. The JPG will usually be several times smaller than the PNG, which makes it far easier to email, upload and share. Transparent areas become white, and the tool warns you when your PNG really has them.",
  "intro": [
    "PNG is the right format for screenshots, logos and graphics, but it is a heavy one for photographs. A single PNG photo can weigh ten megabytes or more, which is why email services reject it, upload forms time out and websites load slowly. Converting PNG to JPG is the standard fix: for photos and photo-like images, JPG keeps the picture looking the same while cutting the file size dramatically, often by 80 or 90 percent.",
    "This page is preset to JPG, so converting takes seconds. Add one PNG or a whole batch, pick a quality, convert, and download the JPGs individually or in a ZIP. Everything runs in your browser, so screenshots of documents, family photos and work graphics are never uploaded anywhere."
  ],
  "howTo": [
    "Drop your PNG images onto the box, or choose them from your device.",
    "Check that JPG is the selected output format; it already is on this page.",
    "Set the quality. 85 to 90 suits most photos; use 90 to 95 when the image will be printed or edited again.",
    "Read the transparency note if it appears. JPG has no transparent background, so transparent pixels become white.",
    "Press Convert and download each JPG, or all of them together as a ZIP."
  ],
  "howItWorks": {
    "paragraphs": [
      "PNG stores every pixel exactly, using lossless compression. That is perfect for text, logos and flat graphics, but wasteful for photographs, where neighbouring pixels are almost identical and the eye cannot perceive tiny differences. JPG takes the opposite approach: it analyses the image in small blocks, keeps the information the eye is sensitive to and discards much of the rest. That is why a photograph that weighs 8 MB as PNG can become a 700 KB JPG that looks, at normal viewing size, exactly the same.",
      "The quality slider controls how much is discarded. At 90, only very fine detail goes; at 70, smooth gradients such as skies may start to show faint blocks; at 50, the damage is obvious. This tool re-encodes your PNG once, directly from the original pixels, so the result is as clean as a JPG of that picture can be. Converting a JPG back to PNG later would not restore anything, which is why it is worth keeping the original PNG of anything you may need to edit again.",
      "Transparency is the main thing PNG can do that JPG cannot. Logos, stickers and product cut-outs often rely on it. When the tool finds genuinely transparent pixels in your PNG, it tells you, and those areas are filled with white in the JPG. If the transparency is essential, keep the PNG or convert to WebP, which supports transparency and still compresses photos well. Text is the other caution: JPG softens very sharp edges slightly, so for screenshots that are mostly text, PNG remains the sharper choice unless file size forces your hand."
    ],
    "formula": "PNG (lossless, large for photos) -> JPG at quality 85-90 -> same picture, often 80-90% smaller"
  },
  "examples": [
    {
      "title": "A screenshot that is too big to email",
      "body": "A full-screen PNG screenshot can weigh 4 MB or more. Converted to JPG at quality 85 it usually drops below 500 KB and attaches without complaint, while the text in it stays perfectly readable."
    },
    {
      "title": "Photos exported from a design program",
      "body": "Design and photo tools often export PNG by default. Converting a batch of exported product photos to JPG at quality 90 makes them ready for a web shop, where page weight directly affects loading time."
    },
    {
      "title": "A PNG photo for a form with a size limit",
      "body": "Job applications, university portals and official forms commonly cap uploads at 1 or 2 MB. A JPG conversion at quality 80 to 85 brings a large PNG photo under the limit without resizing it."
    },
    {
      "title": "A transparent logo, converted knowingly",
      "body": "A logo PNG with a transparent background becomes a JPG on white. For a document or a slide with a white background that is exactly right; the tool warns you first so the change is a choice, not a surprise."
    }
  ],
  "useCases": [
    "Shrinking PNG photos and screenshots so they can be emailed, uploaded or shared.",
    "Preparing images for websites and online shops, where smaller files load faster.",
    "Meeting the file-size limits of job, university and government upload forms.",
    "Converting batches of PNG exports from design tools into web-ready JPGs.",
    "Flattening transparent PNG graphics onto white for documents and slides."
  ],
  "tips": [
    "Keep the original PNG of anything you might edit again; JPG conversion is a one-way door for fine detail.",
    "For screenshots that are mostly text, compare at 100 percent zoom: if the text looks soft, keep PNG or raise the quality to 95.",
    "If file size does not matter and transparency does, WebP gives you both; use the general image converter for that."
  ],
  "faqs": [
    {
      "q": "How much smaller will the JPG be?",
      "a": "For photographs, typically 80 to 90 percent smaller than the PNG. For flat graphics with few colours the saving is smaller, and occasionally a very simple graphic is already small as PNG. The tool shows the size of every converted file before you download it."
    },
    {
      "q": "Will my picture look worse as a JPG?",
      "a": "At quality 85 to 90, photographs look the same in normal use. The losses appear first in very sharp edges and smooth gradients, and only become obvious at low quality settings or when you zoom in closely on text."
    },
    {
      "q": "What happens to the transparent background of my PNG?",
      "a": "It becomes white, because JPG cannot store transparency. The tool detects real transparent pixels and warns you before converting, so you can stop and keep the PNG or choose WebP instead."
    },
    {
      "q": "Is PNG to JPG conversion done online or on my device?",
      "a": "On your device. Your browser decodes the PNG and writes the JPG locally; the image is never uploaded, which also means big files convert as fast as your computer allows."
    },
    {
      "q": "Can I convert many PNG files in one go?",
      "a": "Yes. Add several PNGs, convert them with the same settings and download them one by one or bundled in a ZIP."
    },
    {
      "q": "Should I convert screenshots to JPG?",
      "a": "If you need to share them and size matters, yes, at quality 90 or above. If the screenshot is documentation you will archive and read closely, PNG keeps text a little crisper."
    }
  ]
} },
  Tool,
};
