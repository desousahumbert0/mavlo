import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "remove-image-background",
    category: "image-tools",
    glyph: "BG",
    slugs: { en: "remove-image-background" },
    texts: {
      en: {
        name: "Remove Image Background",
        title: "Remove Image Background From Photos of People: Free PNG",
        metaDescription: "Remove the background from a photo of a person and download a transparent PNG. Runs in your browser with MediaPipe, so your photo is never uploaded. Free.",
        h1: "Remove Image Background",
        tagline: "Cut a person out of a photo and save a transparent PNG, in your browser.",
      },
    },
    keywords: ["remove background", "remove image background", "background remover", "transparent background", "remove bg", "cut out person", "png transparent", "erase background", "profile picture background", "photo cutout"],
    related: ["crop-image", "image-converter", "image-compressor"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "A transparent background lets you place a person on a new colour, a design or a different picture. This tool removes the background from a photo of a person: it finds the person in the picture, makes everything else transparent, and lets you download the result as a PNG. You can also fill the background with white or any colour you like, and adjust how soft the edge is.",
        "The cut-out is made in your browser with MediaPipe Selfie Segmentation, an open-source model from Google released under the Apache 2.0 licence. The model files are served from this website, your photo is never uploaded, and no third party receives it.",
      ],
      howTo: [
        "Drop a photo of a person onto the box. A portrait or a selfie works best.",
        "Wait a few seconds. The first time, the engine and the model are loaded; after that it is quick.",
        "Check the preview on the chequered background. Adjust the edge softness and choose a transparent, white or coloured background.",
        "Press Download PNG to save the picture.",
      ],
      howItWorks: {
        paragraphs: [
        "The model looks at the picture and, for every pixel, estimates how likely it is to belong to a person. That gives a soft mask. The tool then sharpens the mask with a smooth curve: pixels clearly inside the person stay fully visible, pixels clearly outside become transparent, and a thin band in between is blended. The softness slider sets the width of that band: a low value gives a crisp edge, a high value gives a feathered one that suits hair.",
        "This is a model for people, trained on photos of people, usually facing the camera and in front of the subject. It is not a general background remover: it will not cut out a product, a pet or a car, and the tool warns you when it finds almost no person in the picture. Crowded scenes, unusual poses, very thin hair strands, glasses with reflections and a background that looks like the person's clothes can leave rough edges, so always check the preview.",
        "The result is saved as a PNG, which supports transparency. Large photos are scaled so the longest side is at most 3000 pixels, which keeps the work fast and your browser's memory safe. For a smaller file, you can compress the PNG afterwards or convert it with the Image Converter.",
          "The tool runs a machine-learning segmentation model in your browser that classifies each pixel as subject or background, then cuts along that boundary. It works best on photos of people or products with a clear outline against a contrasting background. Hair, glass, smoke and objects held close to the body are the hard cases for any background remover, because their edges are genuinely mixed with the background in the original pixels.",
        ],
      },
      examples: [
        { title: "A profile picture", body: "Remove the background from a selfie and fill it with a flat brand colour for a clean avatar." },
        { title: "An ID-style photo", body: "Choose a white background for a plain, even look; check the edges around the hair before using it." },
        { title: "A cut-out for a design", body: "Download the transparent PNG and place the person over a poster, a slide or a thumbnail." },
        { title: "A clean portrait for a company page", body: "Remove the background from a staff photo and place the cut-out on the brand colour in a design tool, with no studio shoot and no uploading employee photos to a stranger's server." },
      ],
      useCases: [
        "Making profile pictures and avatars with a plain or coloured background.",
        "Preparing a person's cut-out for a thumbnail, a poster or a presentation.",
        "Replacing a messy background in a portrait.",
        "Creating a transparent PNG to use in a design tool.",
        "Cutting a product out of a cluttered desk photo to place it on a clean white shop background.",
      ],
      tips: [
        "Use a well-lit photo where the person stands out from the background; it gives the cleanest edge.",
        "Raise the edge softness for hair and lower it for sharp clothing edges.",
        "A photo taken against a plain wall in even light gives the cleanest edge; busy backgrounds and backlight are where stray fringes appear.",
      ],
      faqs: [
        { q: "Is my photo uploaded?", a: "No. The cut-out is made in your browser. The model files come from this website, and your picture stays on your device." },
        { q: "Does it work on objects, products or pets?", a: "No. The model is built to find people. For objects it will remove most of the picture. Use a photo of a person." },
        { q: "Why are the edges rough around the hair?", a: "Fine hair is hard for any automatic tool. Increase the edge softness, and use a photo with good light and a plain background." },
        { q: "Which file formats can I use?", a: "JPG, PNG and WebP photos. The result is a PNG." },
        { q: "Is it free for commercial use?", a: "The tool is free to use. The model is under the Apache 2.0 licence. You are responsible for having the rights to the photos you edit." },
        { q: "Why did part of my hair or clothing disappear?", a: "Fine or semi-transparent details, such as flyaway hair, lace or glass, mix with the background at the pixel level, and the model has to guess. A plainer background and softer, even light make the boundary much easier to find." },
      ],
    },
  },
  Tool,
};
