import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "svg-to-png",
    category: "image-tools",
    glyph: "S>P",
    slugs: { en: "svg-to-png" },
    texts: {
      en: {
        name: "SVG to PNG",
        title: "SVG to PNG Converter: Vector to PNG Online",
        metaDescription:
          "Convert SVG to PNG free in your browser. Pick the output width, keep transparency or add a background, convert in batches and download a ZIP. No upload.",
        h1: "SVG to PNG Converter",
        tagline: "Turn vector SVG files into PNG images at exactly the size you need, on your device.",
      },
    },
    keywords: [
      "svg to png",
      "convert svg to png",
      "svg to png converter",
      "svg to png online",
      "turn svg into png",
      "export svg as png",
      "svg file to png",
    ],
    related: ["image-converter", "png-to-jpg", "jpg-to-png", "image-resizer"],
    flags: { new: true },
    updated: "2026-12-29",
  },
  content: {
    en: {
      quickAnswer:
        "To convert an SVG to PNG, drop the .svg file here, choose the output width (the height follows the proportions of the drawing), decide whether the background stays transparent, and press Convert to PNG. The PNG is rendered by your own browser at the size you picked, so a logo exported at 1024 px is a true 1024 px image, not an enlarged thumbnail. Nothing is uploaded.",
      intro: [
        "SVG is the format of logos, icons and illustrations because it stores drawings as shapes and paths instead of pixels: the file stays tiny and looks sharp at any size. The trouble starts when the place you need the image — a document, a marketplace listing, a presentation, an app store, a social network or an older program — does not accept SVG at all, or renders it badly. Converting the SVG to PNG solves that: PNG is accepted everywhere and keeps the transparency that makes vector artwork so useful.",
        "The important choice in this converter is the output size. A PNG has fixed pixels, so the width you choose decides how sharp the result looks where you use it. Pick the width you actually need — 512 px for an icon, 1024 or 2048 px for a logo on a website or a print — and the tool renders the vector at that resolution, which is always cleaner than enlarging a small PNG afterwards. You can convert one file or a whole batch and download everything together in a ZIP.",
      ],
      howTo: [
        "Drop your SVG files onto the box, or choose them from your device with the file picker.",
        "Choose the output width: the original size declared in the file, a preset such as 512, 1024 or 2048 px, or your own custom width. The height is calculated from the drawing's proportions.",
        "Choose the background: transparent (the PNG keeps the alpha channel of the drawing), white or black.",
        "Press Convert to PNG, then download each PNG on its own or all of them together as a ZIP.",
      ],
      howItWorks: {
        paragraphs: [
          "Your browser loads the SVG exactly as it would on a web page and draws it onto a canvas at the size you requested. Because the source is vector, the browser re-renders every shape and curve at the target resolution instead of stretching pixels, which is why an SVG exported at 2048 px looks crisp while a 256 px PNG enlarged to the same size would blur. The canvas is then written out as a PNG file with lossless compression.",
          "The size of the drawing comes from the SVG itself: the width and height attributes when they are present, or the viewBox when they are not. If an SVG declares neither, its size cannot be known and the tool says so instead of guessing. Text inside an SVG is rendered with the fonts available on your device, and SVGs that reference external images or stylesheets on the web cannot draw those parts — a limitation of every browser-based converter, because the file is deliberately kept offline on your machine.",
          "Transparency is preserved by default. PNG supports an alpha channel just like SVG, so a logo with nothing behind it stays that way. Choosing a white or black background paints that colour under the drawing first, which is what you want for marketplaces and forms that flatten transparency unpredictably, or for previewing how the artwork behaves on a dark page.",
        ],
        formula: "SVG shapes -> rendered at the width you choose -> PNG pixels (lossless, with transparency)",
      },
      examples: [
        { title: "A logo for a website header", body: "Your designer sent the logo as SVG but the site builder only accepts PNG. Export it at 1024 px wide with a transparent background and it will look sharp on normal and retina screens alike." },
        { title: "Icons for an app or a presentation", body: "Icon sets ship as SVG. Convert the ones you need at 512 px and they drop into slides, documents and app projects without any vector software." },
        { title: "A vector illustration for a marketplace listing", body: "Some marketplaces reject SVG uploads. Convert at 2048 px on a white background and the listing shows the artwork exactly as drawn, with no transparent-background surprises." },
        { title: "A chart or diagram for a report", body: "Charts exported from data tools are often SVG. A PNG at 1600 px wide pastes cleanly into Word, PDF reports and e-mail, where an SVG might not render at all." },
      ],
      useCases: [
        "Preparing logos and icons for websites, apps and documents that only accept raster images.",
        "Uploading vector artwork to marketplaces, social networks and forms that reject SVG.",
        "Printing illustrations, charts and diagrams that were delivered as SVG.",
        "Creating PNG versions of an icon set at several sizes in one batch.",
        "Checking how a transparent logo looks on a white or black background before publishing it.",
      ],
      tips: [
        "Export at the largest size you are likely to need: shrinking a big PNG later is lossless in practice, enlarging a small one is not.",
        "If the PNG will sit on a coloured page, keep the transparent background so the page colour shows through naturally.",
        "For icons used at 16-32 px, also export a small version and check the drawing still reads well at that size; fine detail disappears.",
      ],
      faqs: [
        { q: "Why convert SVG to PNG at all?", a: "Because many programs, websites and upload forms still do not accept SVG, or display it inconsistently. PNG opens everywhere and keeps transparency, so it is the safest raster version of a vector drawing." },
        { q: "What size should I choose for the PNG?", a: "The size where you will use it, or a little larger. Icons usually need 256-512 px, website logos 512-1024 px, and print or large displays 2048 px or more. A bigger export is always sharper; you can shrink it later without losing quality." },
        { q: "Does the PNG keep the transparent background?", a: "Yes, with the Transparent background option, which is the default. PNG supports an alpha channel like SVG. Choose white or black if the destination flattens transparency or you want to preview the artwork on that background." },
        { q: "Can I convert several SVG files at once?", a: "Yes. Add as many SVG files as you like, convert them with the same settings and download the PNGs one by one or together in a ZIP file." },
        { q: "Why does my SVG look different after conversion?", a: "Almost always because of fonts or external references. Text is drawn with the fonts installed on your device, and an SVG that loads images or styles from the web cannot fetch them here, because the conversion never leaves your machine. Converting text to outlines in your vector editor avoids both problems." },
        { q: "Are my files uploaded to a server?", a: "No. The SVG is drawn and the PNG is written by your own browser, on your device. You can disconnect from the internet after the page loads and the conversion still works." },
      ],
    },
  },
  Tool,
};
