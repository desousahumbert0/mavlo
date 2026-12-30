import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "trim-video",
    category: "audio-video",
    glyph: "CUT",
    slugs: { en: "trim-video" },
    texts: {
      en: {
        name: "Trim Video",
        title: "Trim Video: Cut a Clip From an MP4 With Start and End",
        metaDescription: "Cut a part of a video by setting the start and end time. Fast mode keeps full quality in seconds; exact mode cuts to the frame. In your browser, no upload.",
        h1: "Trim Video",
        tagline: "Cut a section out of a video by choosing the start and end, on your device.",
      },
    },
    keywords: ["trim video", "cut video", "video cutter", "video trimmer", "cut mp4", "trim mp4", "clip video", "cut a part of a video", "video splitter online", "crop video length"],
    related: ["compress-video", "video-to-gif", "audio-trimmer"],
    flags: { new: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "Trimming a video means keeping only the part you need and discarding the rest. This tool cuts a section out of an MP4, MOV or WebM file: you set a start time and an end time, preview the clip, and download it as a new file. It is useful for sharing the best moment of a long recording, removing the first and last seconds, or making a short clip for a message.",
        "The video is cut by ffmpeg running in your browser. Nothing is uploaded and nothing is stored. The first time, the engine of about 30 MB is downloaded from this website.",
      ],
      howTo: [
        "Drop a video onto the box. A preview player appears.",
        "Play the preview and press Use current at the right moments to set the start and the end, or type the times as minutes and seconds.",
        "Choose Fast (no quality loss) or Exact to the frame.",
        "Press Trim video, then watch the result and download it.",
      ],
      howItWorks: {
        paragraphs: [
        "Fast mode copies the video and sound as they are, without re-encoding. That is very quick and keeps the original quality, but video is stored in groups of frames, and a cut can only start cleanly at the beginning of a group, called a keyframe. The clip therefore begins at the nearest keyframe before your start time, which is usually a fraction of a second, and sometimes a little more.",
        "Exact mode re-encodes the clip with H.264 video and AAC sound, so it can begin precisely at the time you set. It takes longer, depending on the length of the clip, and the picture is very slightly different from the original because it is compressed again, though at a high quality setting. The result is an MP4.",
        "Times can be typed as seconds, minutes and seconds, or hours, minutes and seconds, such as 1:23.5. The end must be after the start and inside the video. Because the browser holds the file in memory, videos above 1 GB are refused. If your browser cannot play a video, the tool still tries to cut it, but you will not see the preview.",
          "Trimming here does not re-encode your video. The tool reads the file in the browser, copies the section between the start and end points into a new file and keeps the original video and audio streams, which is why it is fast and the quality is identical. The cut lands on the nearest keyframe the format allows, so the result can start a fraction of a second before or after the exact frame you picked on some files.",
        ],
      },
      examples: [
        { title: "The best 20 seconds of a long recording", body: "Set the start at 4:10 and the end at 4:30, use Fast mode and you get the clip within seconds at full quality." },
        { title: "Removing the first 5 seconds", body: "Set the start to 0:05 and the end to the full length of the video." },
        { title: "A precise cut for a presentation", body: "Use Exact mode so the clip starts on the frame you chose, not on the nearest keyframe." },
        { title: "The goal, without the match", body: "Open a full match recording, set the start just before the counter-attack and the end after the celebration, and export a 40-second clip that a chat app will accept." },
      ],
      useCases: [
        "Sharing a highlight from a long recording.",
        "Removing a mistake at the start or end of a clip.",
        "Making a short clip for a chat or a social post.",
        "Shrinking a video before compressing it, which makes compression faster.",
        "Cutting the empty minutes from the start and end of a screen recording before sharing it with your team.",
      ],
      tips: [
        "Use Fast mode first; if the start is not exactly where you want it, switch to Exact.",
        "Cut first, then compress: the smaller video compresses faster.",
        "Leave half a second of margin at both ends; players and chat apps often clip the first frames on playback.",
      ],
      faqs: [
        { q: "Is my video uploaded?", a: "No. The video is cut by ffmpeg inside your browser and never leaves your device." },
        { q: "Why does the clip start a little early in Fast mode?", a: "Video can only be cut without re-encoding at a keyframe. The clip starts at the nearest earlier keyframe. Use Exact mode for a frame-precise start." },
        { q: "Does Fast mode reduce quality?", a: "No. It copies the original data, so the quality is identical and the cut takes seconds." },
        { q: "Which formats are supported?", a: "MP4, MOV and WebM files that your browser can read. Fast mode keeps the same container; Exact mode produces an MP4." },
        { q: "Is there a size limit?", a: "Videos over 1 GB are refused because the browser must hold the video in memory." },
        { q: "Why is the trimmed video slightly longer or shorter than I set?", a: "Because the streams are copied rather than re-encoded, cuts must fall on keyframes, the complete frames from which the video is decoded. The tool chooses the closest keyframes, which can shift each end by a fraction of a second, but the quality stays exactly the original." },
      ],
    },
  },
  Tool,
};
