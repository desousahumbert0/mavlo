import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "images-to-gif",
    category: "image-tools",
    glyph: "GIF",
    slugs: { en: "images-to-gif" },
    texts: {
      en: {
        name: "Images to GIF",
        title: "Images to GIF: Make an Animated GIF From Pictures",
        metaDescription: "Combine several images into one animated GIF. Reorder frames, set the speed and size, play forward and back, and download. Made in your browser, no upload.",
        h1: "Images to GIF Maker",
        tagline: "Turn a set of pictures into an animated GIF with the speed you choose.",
      },
    },
    keywords: ["images to gif", "photos to gif", "gif maker", "make gif from pictures", "create animated gif", "jpg to gif", "png to gif", "slideshow gif", "animated gif maker", "combine images into gif"],
    related: ["video-to-gif", "image-compressor", "image-resizer"],
    flags: { new: true },
    updated: "2026-12-14",
  },
  content: {
    en: {
      intro: [
        "A GIF animation is just a stack of pictures shown one after another. This tool lets you build one from your own images: add two or more pictures, arrange them in the order you want, choose how long each stays on screen and how wide the GIF should be, and download the finished animation. It suits photo slideshows, simple step-by-step demonstrations, product views and stop-motion experiments.",
        "The animation is built in your browser. Your pictures are never uploaded, and the GIF is encoded by a small program that runs on your own device.",
      ],
      howTo: [
        "Drop two or more images, or choose them from your device. Add more at any time.",
        "Use the arrows to put the frames in order and the cross to remove a frame.",
        "Set the width, the time per image and how images of different shapes are handled. Optionally play forward and back.",
        "Press Create GIF, watch the progress, then preview the animation and download it.",
      ],
      howItWorks: {
        paragraphs: [
        "All frames share one size. The first image sets the shape, and the width you choose sets the pixel size. Images with a different shape are either fitted inside the frame with bars of a colour you pick, or enlarged to fill the frame and cropped at the edges. Photos with an orientation flag from a phone are turned upright first.",
        "The speed is the time each image stays on screen, from a twentieth of a second to three seconds. GIF stores times in hundredths of a second, so values are rounded to that. The forward-and-back option plays the frames in order and then in reverse without repeating the end frames, which makes a smooth loop for subjects such as a turning product or a growing plant.",
        "GIF is an old format with limits. Each picture can use only 256 colours, so photos can show banding, and the file can get large with many frames or a large width. The better colours option adds dithering, which hides banding but enlarges the file. To keep memory under control, the tool refuses combinations that would need too much, and tells you to use fewer images or a smaller width.",
        ],
        formula: "memory ≈ width × height × 4 bytes × frames",
      },
      examples: [
        { title: "A photo slideshow", body: "Add 8 photos, set 1.5 seconds per image and a width of 640 pixels for a looping slideshow." },
        { title: "A stop-motion clip", body: "Add 12 frames, set 0.1 seconds per image and a width of 480 pixels for a smooth animation." },
        { title: "A product turntable", body: "Add the views from different angles, set 0.2 seconds and turn on forward and back for a seamless swing." },
      ],
      useCases: [
        "Making a looping photo slideshow for a chat or a web page.",
        "Showing a series of steps or screenshots as one animation.",
        "Creating a simple stop-motion animation from photographs.",
        "Building a lightweight animated banner or avatar.",
      ],
      tips: [
        "Keep the number of images and the width modest for small files: 6 to 12 frames at 480 pixels works well.",
        "Use pictures with the same orientation to avoid bars or cropping.",
      ],
      faqs: [
        { q: "Are my pictures uploaded?", a: "No. The GIF is made entirely in your browser." },
        { q: "How many images can I use?", a: "Up to 120 images, as long as the combination of width and frame count fits in your device's memory." },
        { q: "Why is my GIF large?", a: "GIF compresses poorly. Use fewer images, a smaller width, or leave the better colours option off." },
        { q: "Can I change the speed of each image separately?", a: "No. All images share the same time on screen, which keeps the animation steady." },
        { q: "Does it keep transparency?", a: "No. Transparent areas are filled with the bar colour you choose, white by default." },
      ],
    },
  },
  Tool,
};
