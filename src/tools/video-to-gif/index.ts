import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "video-to-gif",
    category: "audio-video",
    glyph: "GIF",
    slugs: { en: "video-to-gif" },
    texts: {
      en: {
        name: "Video to GIF",
        title: "Video to GIF: Turn a Video Clip Into an Animated GIF",
        metaDescription:
          "Make an animated GIF from an MP4 or WebM video. Choose the start and end, size and frame rate, see progress and cancel anytime. Made in your browser, no upload.",
        h1: "Video to GIF Converter",
        tagline: "Cut a short clip from a video and save it as an animated GIF, on your device.",
      },
    },
    keywords: ["video to gif", "mp4 to gif", "webm to gif", "make gif", "gif maker", "animated gif", "convert video to gif", "clip to gif", "screen recording to gif", "gif from video"],
    related: ["audio-trimmer", "mp4-to-mp3", "image-compressor"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "An animated GIF is a short, silent, looping clip that plays almost anywhere without a video player: in chats, documentation, emails and web pages. This tool turns a stretch of a video into a GIF. Pick the start and end, the width and the number of frames per second, and watch the progress as it is made.",
        "The GIF is built entirely in your browser from the frames of your video. The file is never uploaded and no server does the work. The trade-off is that your device does the processing, so long clips and large sizes take time and memory, and the tool warns you before that becomes a problem.",
      ],
      howTo: [
        "Drop an MP4 or WebM video onto the box. A preview player appears.",
        "Set the start and end times in seconds. Play the preview and press the buttons to take the start or end from the current position.",
        "Choose the width and the frames per second. Fewer frames and a smaller width mean a smaller GIF.",
        "Press Create GIF. Watch the progress, cancel if you need to, then preview and download the result.",
      ],
      howItWorks: {
        paragraphs: [
          "Your browser plays the video and the tool asks it for one picture at each moment in the chosen stretch: for 10 frames per second and a 3-second clip, that is 30 pictures. Each is scaled to the width you chose and kept in memory. A small built-in encoder then picks a palette of up to 256 colours for the whole clip, writes the frames in the GIF format with LZW compression, and makes the animation loop forever.",
          "GIF is an old format with limits that explain its behaviour. It has no sound and only 256 colours per picture, so gradients and photographs can look banded. The “better colours” option adds dithering, which mixes dots of different colours to hide banding, but it also tends to make files larger. File size depends on the width, the number of frames, the length and how much of the picture changes, and cannot be predicted exactly, so the tool does not promise one.",
          "Memory is the main limit. Every frame is stored uncompressed while the GIF is being made, so the tool refuses to start when the planned frames would need too much memory, and warns you for long clips. Which videos you can use depends on your browser: MP4 with H.264 and WebM play in current versions of Chrome, Edge, Safari and Firefox, but a video your browser cannot play cannot be converted here. Seeking to exact frames can be slightly imprecise on some videos.",
          "The tool samples frames from the video at the rate and size you choose and assembles them into a GIF in your browser. Two numbers decide the file size: the width in pixels and the frames per second. Halving the width quarters the pixels in each frame, which is why a modest size keeps GIFs small enough to post. Long clips make heavy files however you set them, so GIFs reward short, punchy moments.",
        ],
        formula: "frames = (end − start) × frames per second\nmemory ≈ width × height × 4 bytes × frames",
      },
      examples: [
        { title: "A reaction clip of 3 seconds", body: "At 10 frames per second and 320 pixels wide, a three-second clip is 30 frames, which is a modest size for chat and email." },
        { title: "A screen recording for documentation", body: "Use 8 to 12 frames per second and a width around 640 pixels so that interface text stays readable." },
        { title: "A smaller GIF for a web page", body: "Reduce the width to 240 or 320, lower the frame rate to 8 and shorten the clip to cut the file size." },
        { title: "A three-second reaction", body: "Trim to the exact three seconds of a goal celebration, export at a modest width, and you have a reaction GIF that loads instantly in chat." },
      ],
      useCases: [
        "Creating short looping clips for chats, forums and social posts.",
        "Showing a step in a software tutorial or bug report as an animation.",
        "Turning a screen recording into a GIF for documentation.",
        "Making a lightweight animated preview of a video.",
        "Showing a quick product movement or a before-and-after change in a listing or a help article, without embedding a video.",
      ],
      tips: [
        "Keep clips short, ideally under ten seconds. GIF files grow quickly with length and size.",
        "If the GIF is too big, lower the width first, then the frame rate, then shorten the clip.",
        "Cut the clip tightly before converting: every extra second is paid for in file size, and the first frame is what people see while it loads.",
      ],
      faqs: [
        { q: "Is my video uploaded?", a: "No. The GIF is made in your browser and your video never leaves your device." },
        { q: "Why is my GIF so large?", a: "GIF compresses poorly compared with video. Reduce the width, lower the frames per second, shorten the clip, or leave dithering off." },
        { q: "Which video formats work?", a: "Any video your browser can play, which usually includes MP4 (H.264) and WebM. If the video does not play in your browser, the tool cannot read its frames." },
        { q: "Can I cancel while it is working?", a: "Yes. Press Cancel during the frame capture or the encoding and the work stops without producing a file." },
        { q: "Does the GIF include sound?", a: "No. The GIF format has no sound. To keep the audio from a video, use the MP4 to MP3 tool." },
        { q: "Why is my GIF file so large?", a: "A GIF stores every frame as a full picture, with only basic compression. Reduce the width, lower the frame rate or shorten the clip; width has the biggest effect, because it shrinks every frame at once." },
      ],
    },
  },
  Tool,
};
