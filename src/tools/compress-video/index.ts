import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "compress-video",
    category: "audio-video",
    glyph: "MP4",
    slugs: { en: "compress-video" },
    texts: {
      en: {
        name: "Compress Video",
        title: "Compress Video: Make an MP4 Smaller in Your Browser",
        metaDescription: "Reduce the size of an MP4 or MOV video by choosing quality and resolution. Runs on your device with ffmpeg, so your video is never uploaded. Free.",
        h1: "Compress Video",
        tagline: "Shrink a video's file size by choosing the quality and resolution, on your device.",
      },
    },
    keywords: ["compress video", "video compressor", "reduce video size", "shrink mp4", "compress mp4", "make video smaller", "reduce video file size", "video compression online", "resize video", "compress video for email"],
    related: ["trim-video", "video-to-gif", "mp4-to-mp3"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "Videos are large, and the limits on email, messaging apps and upload forms are small. This tool re-encodes a video so that it takes less space: you choose the quality and, if you wish, a lower resolution, and you get a new MP4 file that plays almost everywhere. You can also remove the sound for an even smaller file.",
        "The work is done by ffmpeg running inside your browser. Your video is not uploaded and nothing is stored. The first time you use it, the video engine of about 30 MB is downloaded from this website and kept by your browser.",
      ],
      howTo: [
        "Drop an MP4, MOV or WebM video onto the box and check the preview.",
        "Choose the quality (high, balanced or smallest file) and, if you want, a lower resolution such as 720p or 480p.",
        "Press Compress video and wait. A progress bar shows how far it has got, and you can cancel at any time.",
        "Compare the old and new sizes, watch the result and download the MP4.",
      ],
      howItWorks: {
        paragraphs: [
        "The tool encodes the video with the H.264 codec, the most compatible one, and the sound with AAC. Quality is controlled by a setting called CRF: lower numbers keep more detail and make bigger files. High quality uses 23, balanced uses 28 and smallest file uses 32. Choosing a lower resolution makes the biggest difference of all, because a 720p picture has less than half the pixels of 1080p. The resolution is only ever reduced, never enlarged.",
        "Compressing in a browser is slower than on a desktop program, often several times slower than the length of the video, because the engine runs as WebAssembly on a single thread. A short clip takes seconds or a minute or two; a long film can take much longer. Keep the tab open, and try not to run other heavy pages at the same time. Browsers also limit memory, so very large files are refused and files above 300 MB show a warning.",
        "The result is not always smaller. A video that was already compressed hard can come out the same size or slightly larger, and the tool says so instead of hiding it. In that case lower the resolution or choose the smallest-file quality. Compression is lossy, so the new file never has more quality than the original.",
          "Compression re-encodes the video in your browser at a lower bitrate, and, where you choose it, at a smaller resolution. Bitrate decides most of the file size: halving the bitrate roughly halves the file. Fast movement and detailed scenes, such as sport or confetti, need more bitrate to stay clean than a talking head does, so the same setting can look great on one clip and blocky on another; the preview lets you judge before you commit to a long job.",
        ],
        formula: "smaller size = lower resolution + higher CRF\nCRF 23 (high) · 28 (balanced) · 32 (smallest)",
      },
      examples: [
        { title: "A phone video of 200 MB at 1080p", body: "At balanced quality and 720p it is often reduced to a fraction of the size while still looking good on a phone." },
        { title: "A screen recording for email", body: "Choose 720p and the smallest file to get below an attachment limit; text stays readable at 720p." },
        { title: "A clip for a messaging app", body: "Use 480p and remove the sound if you do not need it for a very small file." },
        { title: "A clip under the messaging limit", body: "A two-minute phone video of 180 MB compresses to under 25 MB at the messaging preset, small enough to send in a chat without splitting it into pieces." },
      ],
      useCases: [
        "Fitting a video under an email or messaging size limit.",
        "Reducing the size of videos before uploading them to a site.",
        "Freeing storage by shrinking old recordings.",
        "Preparing a lighter version of a video for a slow connection.",
        "Shrinking a screen recording so it fits an email attachment limit or a learning platform's upload cap.",
      ],
      tips: [
        "Lowering the resolution saves the most space. Try 720p before touching the quality.",
        "Cut the video first with Trim Video: a shorter video is smaller and compresses faster.",
        "Compress a short section first and watch it at full size; if faces and text stay clean there, the same settings are safe for the whole file.",
      ],
      faqs: [
        { q: "Is my video uploaded?", a: "No. The video is processed by ffmpeg inside your browser and never leaves your device. Only the engine files are downloaded from this site." },
        { q: "Why does it take so long?", a: "Browser encoding is slower than a desktop program. Short clips are quick, long videos can take many minutes. Keep the tab open." },
        { q: "Why is the new file not smaller?", a: "If the original was already compressed heavily, there is little to gain. Choose a lower resolution or the smallest-file quality." },
        { q: "What is the output format?", a: "An MP4 with H.264 video and AAC sound, which plays on practically every phone, computer and browser." },
        { q: "Is there a size limit?", a: "Videos over 1 GB are refused, and files over 300 MB show a warning, because the browser has to hold the video in memory." },
        { q: "How much quality will I lose?", a: "Some, always: re-encoding discards information the encoder judges you will not miss. At the higher presets the difference is hard to see on a phone screen; at the smallest sizes, fine detail and fast motion soften first." },
      ],
    },
  },
  Tool,
};
