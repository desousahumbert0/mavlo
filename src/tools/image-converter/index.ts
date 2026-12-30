import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "image-converter",
    category: "image-tools",
    glyph: "⇄",
    slugs: { en: "image-converter" },
    texts: {
      en: {
        name: "Image Format Converter",
        title: "Image Converter: JPG, PNG & WebP to Any Format",
        metaDescription:
          "Convert images between JPG, PNG and WebP in your browser. Transparency is kept when the new format allows it, with a clear warning when it does not. No upload.",
        h1: "Image Format Converter",
        tagline: "Switch images between JPG, PNG and WebP, with clear warnings about what changes.",
      },
    },
    keywords: ["image converter", "convert image", "jpg to png", "png to jpg", "webp to jpg", "jpg to webp", "png to webp", "webp to png", "jpeg to png", "image format", "change format", "file format"],
    related: ["webp-to-jpg", "png-to-jpg", "jpg-to-png", "image-compressor", "heic-to-jpg"],
    presets: [
      { label: "JPG to PNG", query: "to=png", keywords: ["jpeg to png"] },
      { label: "PNG to JPG", query: "to=jpeg", keywords: ["png to jpeg"] },
      { label: "WebP to JPG", query: "to=jpeg", keywords: ["webp to jpeg"] },
      { label: "JPG to WebP", query: "to=webp", keywords: ["jpeg to webp"] },
      { label: "PNG to WebP", query: "to=webp" },
      { label: "WebP to PNG", query: "to=png" },
    ],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "JPG, PNG and WebP each suit different jobs. JPG is the usual choice for photographs, PNG keeps sharp edges and transparency, and WebP can do both at a smaller size. This converter changes images from any one of them to any other, one file or many at a time, and tells you what each conversion will change before you download.",
        "The conversion happens in your browser, so your pictures are never uploaded. When you convert to a format that cannot hold transparency, the tool says so, because a transparent PNG saved as JPG gets a white background.",
      ],
      howTo: [
        "Drop JPG, PNG or WebP images onto the box, or choose them from your device.",
        "Pick the format you want: JPG, PNG or WebP. For JPG and WebP, set the quality.",
        "Read the notes under the settings. They explain any loss of transparency or detail for the formats you picked.",
        "Press Convert, then download each file or all of them as a ZIP.",
      ],
      howItWorks: {
        paragraphs: [
          "Each image is decoded into pixels and then written again in the new format by your browser. Nothing about the picture is guessed: the pixels you see are the pixels that are saved. Photos taken sideways on a phone are turned the right way up, and the result is a new file, so your original is untouched.",
          "Transparency is the main thing that can change. PNG and WebP can store a transparent background, but JPG cannot, so the tool fills transparent areas with white when saving to JPG. It scans the picture and warns you only when transparency is really present. Going the other way, from JPG to PNG or WebP, adds an alpha channel with nothing transparent in it.",
          "Quality is the other thing to know about. JPG is always lossy, and WebP is saved lossy at the quality you choose here, so converting a picture that is already compressed, for example PNG to JPG or JPG to WebP, discards a little more detail. Converting to PNG is lossless, but it cannot bring back detail already lost, and PNG files are often much larger than JPG or WebP for photos. Whether WebP can be saved depends on your browser: current versions of Chrome, Edge, Firefox and Safari can.",
          "Converting changes the container and the compression, not the picture itself: the same pixels are re-encoded as JPG, PNG or WebP. The formats trade size against features: JPG is smallest for photos but has no transparency, PNG keeps transparency and text perfectly sharp at a larger size, and WebP usually beats both on size while keeping an option for transparency. Converting a JPG to PNG cannot restore quality the JPG already threw away.",
        ],
        formula: "JPG: lossy, no transparency · PNG: lossless, transparency · WebP: lossy or lossless, transparency",
      },
      examples: [
        { title: "A transparent logo from PNG to JPG", body: "The tool warns that transparent areas will become white. If you need the transparency, convert to WebP or keep the PNG." },
        { title: "A large PNG screenshot to WebP", body: "WebP at a quality around 80 to 90 often gives a much smaller file than PNG for screenshots and photos, and keeps transparency if there is any." },
        { title: "A WebP picture that an older program rejects", body: "Convert it to JPG or PNG. Both open almost everywhere." },
        { title: "A logo that a form insists must be JPG", body: "Convert the transparent PNG logo to JPG for the form, choosing a background colour so the transparent area does not turn black unexpectedly." },
      ],
      useCases: [
        "Making WebP images from a website or a messaging app usable in programs that expect JPG or PNG.",
        "Shrinking images for a website by switching photos to WebP.",
        "Keeping a transparent background by moving a logo from JPG-style flattened art to PNG or WebP.",
        "Preparing pictures for a form or a print shop that accepts only one format.",
        "Turning screenshots from PNG to JPG so they attach quickly to email and chat.",
      ],
      tips: [
        "Convert from the original file whenever you can. Each lossy conversion in a chain adds a little more damage.",
        "For iPhone HEIC photos, use the HEIC to JPG tool first.",
        "Keep one master copy in a lossless format such as PNG and convert copies for each use; repeated JPG saves of the same image slowly degrade it.",
      ],
      faqs: [
        { q: "Are my images uploaded?", a: "No. They are decoded and re-encoded locally by your browser and never leave your device." },
        { q: "Is transparency kept when I convert?", a: "Between PNG and WebP, yes. JPG has no transparency, so transparent areas become white, and the tool warns you when your image actually has transparent pixels." },
        { q: "Will I lose quality?", a: "Converting to JPG or lossy WebP discards some fine detail, controlled by the quality setting. Converting to PNG does not lose more detail but cannot restore what was already lost." },
        { q: "Why is my PNG bigger than the JPG it came from?", a: "PNG stores every pixel exactly, which suits graphics but is inefficient for photographs. A JPG of the same picture is usually much smaller." },
        { q: "Can I convert many images at once?", a: "Yes. Add several files, convert them together and download them one by one or as a ZIP." },
        { q: "Which format should I choose?", a: "Photos: JPG or WebP for the smallest files. Anything with transparency or crisp text and lines: PNG, or WebP if the destination accepts it. When a site names a format, use that one." },
      ],
    },
  },
  Tool,
};
