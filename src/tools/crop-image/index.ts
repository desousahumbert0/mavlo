import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "crop-image",
    category: "image-tools",
    glyph: "CRP",
    slugs: { en: "crop-image" },
    texts: {
      en: {
        name: "Crop Image",
        title: "Crop Image Online: Free Cropper With Ratios and Rotate",
        metaDescription: "Crop a photo to 1:1, 4:5, 16:9 or any free shape, then rotate or flip it. Drag the box, see the exact size and download as PNG, JPG or WebP. No upload.",
        h1: "Crop Image",
        tagline: "Crop a photo to a ratio or a free shape, rotate it and download it in your browser.",
      },
    },
    keywords: ["crop image", "image cropper", "crop photo", "crop picture online", "crop to square", "instagram crop", "1:1 crop", "16:9 crop", "rotate image", "flip image", "cut image"],
    related: ["image-resizer", "image-compressor", "image-converter"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "Cropping removes the parts of a picture you do not need so the subject stands out or the image fits a required shape. This tool lets you choose a ratio such as 1:1 for a profile picture, 4:5 for a social post or 16:9 for a video thumbnail, or crop freely. Drag the box over the part you want to keep, rotate or flip the picture if it is turned the wrong way, and download the result.",
        "The image is cropped in your browser using a drawing canvas. The file is never uploaded to a server, and your original is not changed: you download a new file.",
      ],
      howTo: [
        "Drop a photo onto the box. It appears with a crop box already fitted to the chosen ratio.",
        "Pick a ratio (Free, 1:1, 4:5, 16:9 and more) or leave it free, and rotate or flip the picture if needed.",
        "Drag the box to move it, drag a corner to resize it, or use the arrow keys for fine moves. The size in pixels is shown below.",
        "Choose PNG, JPG or WebP, press Crop image and download the new picture.",
      ],
      howItWorks: {
        paragraphs: [
        "When you pick a ratio, the box keeps that width-to-height proportion as you resize it, and it is always kept inside the picture. The crop is cut from the full-resolution image, not from the preview, so you keep every pixel inside the box. A 4000 by 3000 photo cropped to a 1:1 box of 3000 pixels gives a 3000 by 3000 picture.",
        "Rotating turns the picture in steps of 90 degrees and flipping mirrors it left to right. Both happen before the crop, so what you see is what you get. Photos that carry an orientation flag from a phone camera are straightened automatically on opening.",
        "PNG keeps every pixel exactly and supports transparency, which suits graphics and screenshots. JPG gives smaller files for photographs, with a quality slider, and fills any transparent area with white. WebP is smaller still in modern browsers. Very large images are refused because browsers cannot draw canvases beyond a certain size, and the tool says so instead of failing silently.",
          "Cropping discards the pixels outside the frame you choose and saves what remains as a new image; nothing is stretched or invented. Fixing the aspect ratio, such as 1:1 for a profile picture or 16:9 for a video thumbnail, locks the frame's proportions while you drag, so the result fits its destination exactly. Cropping cannot add detail: a small crop from a large photo will look softer when shown big.",
        ],
        formula: "ratio = width ÷ height\n1:1 → 1, 4:5 → 0.8, 16:9 → 1.778",
      },
      examples: [
        { title: "A profile picture", body: "Choose 1:1, centre the box on the face and download a square image ready for any account." },
        { title: "An Instagram portrait post", body: "Choose 4:5 and drag the box over the part of the photo you want to show; the result keeps the full resolution." },
        { title: "A YouTube thumbnail", body: "Choose 16:9, crop the key area of the frame and save as JPG at 90% quality for a small file." },
        { title: "A square profile photo from a group shot", body: "Lock the 1:1 ratio, drag the frame around one face in a group photo, and export a clean square avatar without anyone else's shoulders in it." },
      ],
      useCases: [
        "Making square or portrait versions of a photo for social networks.",
        "Removing distracting edges from a screenshot or a scan.",
        "Preparing a thumbnail or banner with a fixed shape.",
        "Straightening a sideways photo and cropping it in one go.",
        "Cutting a screenshot down to the one window or error message you need to send to support.",
      ],
      tips: [
        "Crop first and resize afterwards: cropping keeps full detail, resizing then makes the file smaller.",
        "Use the arrow keys, with Shift for bigger steps, to place the box exactly.",
        "Crop generously first and refine in a second pass; you can always crop the result further, but you cannot recover pixels you cut away.",
      ],
      faqs: [
        { q: "Is my image uploaded?", a: "No. The crop happens in your browser and the picture never leaves your device." },
        { q: "Does cropping reduce the quality?", a: "PNG keeps the pixels exactly. JPG and WebP re-compress the picture, so choose a high quality setting if you need to keep detail." },
        { q: "Can I crop to an exact pixel size?", a: "The box shows its size in pixels. To get an exact size, crop to the ratio you need and then use the Image Resizer to set the final dimensions." },
        { q: "Why was my image refused?", a: "Browsers limit the size of the drawing surface they can create. Extremely large images, beyond about 100 megapixels, are refused. Reduce the size first." },
        { q: "Can I crop a circle?", a: "This tool makes rectangular crops. Circular profile pictures are made by the website that displays them, so a square crop is the right input." },
        { q: "Does cropping reduce image quality?", a: "The pixels inside the frame are kept unchanged, so the cropped area itself does not lose quality. What changes is how large it can be shown: a small region enlarged to full screen will look soft, because there are fewer pixels to spread out." },
      ],
    },
  },
  Tool,
};
