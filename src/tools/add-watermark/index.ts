import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "add-watermark",
    category: "image-tools",
    glyph: "WM",
    slugs: { en: "add-watermark-to-image" },
    texts: {
      en: {
        name: "Add Watermark to Image",
        title: "Add Watermark to Image: Text or Logo, Free and Private",
        metaDescription: "Add a text or logo watermark to one or many photos. Choose the position, size, opacity and rotation, or tile it across the image. Made in your browser.",
        h1: "Add Watermark to Image",
        tagline: "Put your text or logo on photos, with the position, size and opacity you choose.",
      },
    },
    keywords: ["add watermark", "watermark image", "watermark photo", "image watermark", "text watermark", "logo watermark", "protect photos", "copyright photo", "batch watermark", "watermark maker"],
    related: ["image-resizer", "crop-image", "image-compressor"],
    flags: { new: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "A watermark is a mark placed over a photo to show who made it or to discourage others from reusing it without credit. This tool adds a text or a logo to one photo or to many at once. You choose where it goes, how large it is, how transparent it is and whether it is tilted, or you can repeat it across the whole image like a pattern.",
        "The watermark is drawn in your browser. Your photos are not uploaded, and when you add several photos the results are packed into a single ZIP file.",
      ],
      howTo: [
        "Drop one or more photos onto the box. The first one appears in a live preview.",
        "Choose Text and type your mark, or choose Logo and upload an image, ideally a PNG with a transparent background.",
        "Set the size, opacity, rotation and margin, then pick one of the nine positions or repeat the mark across the image.",
        "Choose the format and press Download. With several photos you receive a ZIP file.",
      ],
      howItWorks: {
        paragraphs: [
        "Text is drawn in bold in the colour you choose. Its size is a percentage of the shorter side of each photo, so the mark looks proportionally the same on a small picture and on a large one. A logo is scaled in the same way, based on the width of the photo. Opacity lets the photo show through, and the rotation can tilt the mark, which is useful for diagonal marks.",
        "The nine-position grid places the mark in a corner, at an edge or in the centre, keeping a margin you can adjust. The repeat option fills the image with the mark in a staggered pattern, which is much harder to crop out than a single mark in a corner, though it covers more of the picture. A lower opacity helps keep the photo pleasant to look at.",
        "A watermark deters casual reuse but does not make a photo impossible to copy. Anyone with editing skills can remove or hide a mark, particularly one in a corner. JPG gives the smallest files and PNG keeps every pixel. Photos with an orientation flag from a phone are straightened before the mark is added, and very large images are refused because browsers cannot draw them.",
          "The watermark is drawn onto the image itself in your browser, at the position, size and opacity you choose, and baked into the exported file. A tiled or diagonal watermark repeated across the whole image is much harder to crop out than a single corner logo, but it also covers more of the picture. Once exported, the mark cannot be removed cleanly, so always keep your unwatermarked original.",
        ],
      },
      examples: [
        { title: "Marking portfolio photos", body: "Use your name at 5% size, 50% opacity in the bottom-right corner for a discreet signature." },
        { title: "Protecting previews for a client", body: "Repeat the text diagonally at a low opacity so the preview cannot be used in place of the final photo." },
        { title: "Branding product pictures", body: "Upload your logo as a transparent PNG and place it in the top-left corner of every product photo in one go." },
        { title: "Proofs a client can approve but not use", body: "Send a client a set of portraits with a semi-transparent diagonal name across the middle: they can judge expressions and colour, and order prints, without having a usable free copy." },
      ],
      useCases: [
        "Signing photography and artwork before sharing it online.",
        "Protecting preview images sent to clients.",
        "Adding a shop logo to product photos in bulk.",
        "Stamping documents or screenshots with a label such as DRAFT.",
        "Marking sample product photos for a catalogue so competitors cannot lift them directly.",
      ],
      tips: [
        "Use a transparent PNG for logos and a medium opacity, around 40 to 60 per cent, so the mark is visible but not distracting.",
        "For stronger protection use the repeat option and a diagonal angle.",
        "Around 30 to 40 percent opacity is the sweet spot for proofs: clearly visible over both dark and light areas, but the image underneath can still be judged.",
      ],
      faqs: [
        { q: "Are my photos uploaded?", a: "No. The watermark is added in your browser and your photos stay on your device." },
        { q: "Can I watermark many photos at once?", a: "Yes, up to 50 photos. They are saved together in one ZIP file." },
        { q: "Can a watermark be removed?", a: "A determined editor can remove or cover a watermark. Repeating it across the image and using some transparency makes that harder, but nothing is foolproof." },
        { q: "Why was a photo refused?", a: "Browsers limit the size of the picture they can draw. Extremely large photos are refused; reduce their size first." },
        { q: "Does it keep the original photos?", a: "Yes. Your files are not changed. The watermarked copies are new files with the name followed by -watermarked." },
        { q: "Can a watermark be removed from the exported image?", a: "Not cleanly. The marked pixels are replaced in the exported file, so removing the mark means reconstructing what was underneath. That is the point of a watermark, and also why you should always keep the original file without the mark." },
      ],
    },
  },
  Tool,
};
