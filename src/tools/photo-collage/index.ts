import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "photo-collage",
    category: "image-tools",
    glyph: "COL",
    slugs: { en: "photo-collage-maker" },
    texts: {
      en: {
        name: "Photo Collage Maker",
        title: "Photo Collage Maker: Put Photos in a Grid and Download",
        metaDescription: "Make a photo collage online. Pick a grid, set the gap, border, rounded corners and background, reorder the photos and download a JPG or PNG. No upload.",
        h1: "Photo Collage Maker",
        tagline: "Combine several photos into one picture with a grid layout you choose.",
      },
    },
    keywords: ["photo collage", "collage maker", "make a collage", "photo grid", "picture collage", "photo grid maker", "combine photos", "instagram grid", "photo layout", "create collage online"],
    related: ["crop-image", "images-to-gif", "image-resizer"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "A collage puts several photos into a single picture, which is handy for sharing a trip, an event or a before-and-after in one post. This tool arranges your photos in a grid. You choose the number of columns and rows, the shape of the final picture, the gap between photos, the border, the corners and the background colour, and you can reorder or shuffle the photos until it looks right.",
        "The collage is built in your browser. Your photos are not uploaded and the finished picture is created on your device at the width you choose.",
      ],
      howTo: [
        "Drop your photos onto the box. Add up to 24 and see them in the preview straight away.",
        "Pick a layout such as 2 × 2 or 3 × 3 and the shape of the collage, for example 1:1 or 4:5.",
        "Adjust the gap, border, rounded corners and background colour. Use the arrows or Shuffle to change the order.",
        "Choose the width and the format, then press Download collage.",
      ],
      howItWorks: {
        paragraphs: [
        "Photos fill the grid cells from left to right and top to bottom, in the order of the list below the preview. Each photo is scaled to cover its cell completely and is centred, so the cell is full without stretching the picture; the edges that do not fit are cropped. If you have more photos than cells, the extra ones are shown dimmed and left out; if you have fewer, the empty cells are shown in grey and left in the background colour.",
        "The gap and the border are set for a collage 1000 pixels wide and scale with the final width, so the preview looks like the download. The width options of 1080, 1600 and 2400 pixels suit social posts, screens and prints. A taller shape such as 4:5 or 9:16 suits phone screens and stories, and 16:9 suits slides and video thumbnails.",
        "JPG gives a small file and suits photographs; PNG keeps every pixel and suits collages with graphics or screenshots. Photos with an orientation flag from a phone are straightened when added. Very large collages need a lot of memory, so if your device struggles, choose a smaller width.",
          "The collage is drawn on a canvas in your browser at the resolution you choose, not stitched together on a server. Each photo is scaled and cropped to fill its cell, which keeps the grid tidy but means the edges of a photo can be cut when its shape differs from the cell. Choosing a cell shape close to your photos, or a layout with fewer, larger cells, keeps more of every picture visible.",
        ],
      },
      examples: [
        { title: "A holiday summary", body: "Choose 3 × 3 at 1:1 with a 10 pixel gap and white background for nine photos in one square post." },
        { title: "A before and after", body: "Choose 2 × 1 and 3:2, add the two photos and download a side-by-side comparison." },
        { title: "A story collage", body: "Choose 2 × 3 at 9:16 for six photos in a tall picture made for phone screens." },
        { title: "A before-and-after pair", body: "Use a two-cell layout with the same room photographed before and after a renovation, add a small gap and a white background, and export one image that shows the change at a glance." },
      ],
      useCases: [
        "Sharing several photos from an event in a single post.",
        "Making a before-and-after comparison.",
        "Creating a moodboard or a product overview.",
        "Printing a contact-sheet style picture.",
        "Making a single image for a marketplace listing that shows a product from several angles at once.",
      ],
      tips: [
        "Choose photos with a similar orientation and lighting so the grid looks tidy.",
        "A small gap and a white or black background looks clean on most feeds.",
        "Export at the largest size offered when the collage is going to print; downscaling later is harmless, upscaling is not.",
      ],
      faqs: [
        { q: "Are my photos uploaded?", a: "No. The collage is made in your browser and your photos stay on your device." },
        { q: "How many photos can I add?", a: "Up to 24, and the grid can have up to 16 cells (4 × 4)." },
        { q: "Can I move or zoom a photo inside its cell?", a: "Each photo is centred to fill its cell. You can change which photo goes where by reordering the list, and change the shape of the collage to change the crop." },
        { q: "Which format should I use?", a: "JPG for photographs and small files, PNG for the highest quality." },
        { q: "Why are some photos dimmed in the list?", a: "They do not fit in the chosen layout. Pick a bigger grid or remove some photos." },
        { q: "Why are the edges of my photos cut off?", a: "Each photo fills its cell completely, so a photo whose shape differs from the cell loses its edges, like a full-screen wallpaper. Pick a layout whose cells match your photos' orientation, or use fewer cells, to keep more of each photo." },
      ],
    },
  },
  Tool,
};
