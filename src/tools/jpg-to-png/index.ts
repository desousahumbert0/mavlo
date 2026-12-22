import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
  "id": "jpg-to-png",
  "category": "image-tools",
  "glyph": "J>P",
  "slugs": {
    "en": "jpg-to-png"
  },
  "texts": {
    "en": {
      "name": "JPG to PNG",
      "title": "JPG to PNG Converter: Lossless Working Copies",
      "metaDescription": "Convert JPG to PNG free in your browser. Get a lossless copy that is safe to edit repeatedly and can hold transparency. No upload, no watermark.",
      "h1": "JPG to PNG Converter",
      "tagline": "Turn JPG images into lossless PNG copies that survive repeated editing."
    }
  },
  "keywords": [
    "jpg to png",
    "jpeg to png",
    "convert jpg to png",
    "jpg to png converter",
    "change jpg to png",
    "jpg to transparent png"
  ],
  "related": [
    "image-converter",
    "png-to-jpg",
    "image-resizer",
    "remove-image-background"
  ],
  "flags": {
    "new": true
  },
  "updated": "2026-12-22"
},
  content: { en: {
  "quickAnswer": "To convert JPG to PNG, drop your .jpg file here, keep PNG selected, and press Convert. PNG is lossless, so the PNG contains exactly the pixels your JPG had, with no further quality loss, and it is the format editors, design tools and screenshot workflows prefer. The file will usually be larger than the JPG, and converting cannot restore detail the JPG already discarded.",
  "intro": [
    "JPG is built for small files, not for editing. Every time a JPG is opened and saved again by an editor, it is compressed again and loses a little more detail, which is why pictures that have been edited repeatedly start to look tired. Converting JPG to PNG stops that cycle: PNG is lossless, so once your image is a PNG you can crop it, annotate it, add text or combine it with other graphics and save it as many times as you like without it degrading any further.",
    "This page is preset to PNG. Drop one JPG or a batch, convert, and download the PNGs individually or in a ZIP. The conversion is done by your browser, on your device, so nothing is uploaded. The one thing to know before you start is that PNG files are bigger, often several times bigger for photographs, and that is the honest price of lossless storage."
  ],
  "howTo": [
    "Drop your JPG images onto the box, or choose them from your device.",
    "Check that PNG is the selected output format; it already is on this page.",
    "There is no quality setting to choose: PNG is lossless, so the slider does not apply.",
    "Press Convert, then download each PNG or all of them together as a ZIP.",
    "Keep the PNG as your working copy for editing, and export a JPG again only when you need a small file to share."
  ],
  "howItWorks": {
    "paragraphs": [
      "A JPG stores a compressed approximation of your picture. When your browser opens it, it reconstructs the pixels from that approximation, and those reconstructed pixels are exactly what this tool writes into the PNG. PNG then compresses those pixels losslessly, using patterns and repetition rather than approximation, so the PNG shows precisely what the JPG showed, no better and no worse. Any softness, blockiness or artefacts that were in the JPG are preserved faithfully in the PNG; conversion is not a way to repair a damaged or over-compressed image.",
      "What PNG does give you is a stable master file. Because saving a PNG never discards information, it is the right format for images that will pass through several editing steps: cropping, resizing, adding captions, placing a picture into a collage or cutting out a background. It is also the format that supports a real transparency channel. A JPG has no transparency, so a converted PNG starts out fully opaque, but you can then erase parts of it in an editor and the PNG will keep those transparent areas, something a JPG could never do.",
      "The trade-off is size. For photographs, PNG is inefficient: a 500 KB JPG photo commonly becomes a 2 to 4 MB PNG, because photographic detail does not repeat in the tidy patterns lossless compression exploits. For graphics, screenshots, diagrams and images with large flat areas, PNG is much more competitive and often smaller than you would expect. That is why the usual workflow is PNG while you work and JPG when you publish, not PNG for everything."
    ],
    "formula": "JPG pixels (as decoded) -> PNG lossless encoding -> identical picture, larger file, safe to edit repeatedly"
  },
  "examples": [
    {
      "title": "A photo you are about to annotate",
      "body": "You need to draw arrows and add labels to a JPG for a report. Convert it to PNG first and every save during editing keeps the image exactly as it was, instead of softening the text and lines a little more each time."
    },
    {
      "title": "A JPG logo that needs a transparent background",
      "body": "Convert the JPG to PNG, then remove the background with an editor or the background remover. Only the PNG can keep the transparent result; saving it back as JPG would flatten it onto white again."
    },
    {
      "title": "A screenshot-like JPG for documentation",
      "body": "Images with text, menus and diagrams stay crisper through repeated edits as PNG, which is why documentation and helpdesk teams standardise on it for anything that will be revised."
    },
    {
      "title": "Preparing an image for a collage or design",
      "body": "Design tools layer images and expect lossless sources. Converting your JPGs to PNG before building a collage avoids a fresh round of compression damage at every intermediate save."
    }
  ],
  "useCases": [
    "Creating a lossless working copy of a JPG before editing, annotating or cropping.",
    "Preparing JPG images for background removal, since only PNG keeps transparency.",
    "Feeding design, collage and layout tools that expect PNG sources.",
    "Archiving graphics, diagrams and screenshots in a format that never degrades on save.",
    "Converting batches of JPGs to PNG for documentation and publishing workflows."
  ],
  "tips": [
    "Do not expect a quality improvement: PNG preserves the JPG exactly as it is, including its flaws.",
    "Keep file size in mind for photographs; convert back to JPG with the PNG to JPG page when the finished image is published or emailed.",
    "If you need transparency, convert to PNG first and remove the background afterwards; a JPG cannot hold transparent pixels."
  ],
  "faqs": [
    {
      "q": "Does converting JPG to PNG improve the quality?",
      "a": "No. The PNG contains exactly the pixels the JPG decoded to, including any compression artefacts. What improves is the future: saving the PNG again never loses more detail, while re-saving a JPG does."
    },
    {
      "q": "Why is the PNG so much bigger than the JPG?",
      "a": "Because PNG is lossless and photographs are hard to compress losslessly. A photo that is 500 KB as JPG is commonly 2 to 4 MB as PNG. Graphics and screenshots with flat colours compress far better."
    },
    {
      "q": "Will the converted PNG have a transparent background?",
      "a": "No. JPG has no transparency, so the PNG starts fully opaque. Once it is a PNG you can remove the background in an editor and the transparency will be kept, which is impossible with a JPG."
    },
    {
      "q": "Can I convert many JPGs at once?",
      "a": "Yes. Add several JPG files, convert them together and download the PNGs one by one or all together in a ZIP."
    },
    {
      "q": "Are my images uploaded?",
      "a": "No. Your browser decodes the JPG and writes the PNG locally. Nothing leaves your device, and no account or watermark is involved."
    },
    {
      "q": "When should I keep the JPG instead?",
      "a": "When the image is finished and you need it small: for email, websites and sharing, JPG is the better final format. PNG is for working copies, editing and transparency."
    }
  ]
} },
  Tool,
};
