import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "audio-trimmer",
    category: "audio-video",
    glyph: "✂♪",
    slugs: { en: "audio-trimmer" },
    texts: {
      en: {
        name: "Audio Trimmer",
        title: "Audio Trimmer: Cut MP3, WAV & OGG Files Online, Free",
        metaDescription:
          "Cut a section out of an audio file. See the waveform, set start and end, preview the cut, add fades and export it as WAV or MP3. Works in your browser, no upload.",
        h1: "Audio Trimmer",
        tagline: "Select the part you want, listen to it, and save only that part.",
      },
    },
    keywords: ["audio trimmer", "cut audio", "trim audio", "mp3 cutter", "audio cutter", "cut mp3", "ringtone maker", "audio editor", "trim mp3", "wav cutter", "shorten audio", "audio clip"],
    related: ["mp4-to-mp3", "video-to-gif", "word-counter"],
    flags: { new: true, popular: true },
    updated: "2026-12-30",
  },
  content: {
    en: {
      intro: [
        "An audio trimmer keeps just the part of a recording that you want: a sentence from an interview, the chorus of a song, a sound effect or a ringtone. Load a file, drag the start and end markers over the waveform, listen to your selection and save it as a new file.",
        "Everything happens in your browser. Your audio is decoded on your device, cut there and saved there. It is never uploaded, and the original file is not changed.",
      ],
      howTo: [
        "Drop an audio file onto the box. A waveform of the whole file appears.",
        "Set the start and the end with the sliders, or type exact times such as 1:23.5.",
        "Press Play selection to hear the cut. Adjust until it is right. Optionally add a short fade in or fade out.",
        "Choose WAV or MP3, press Export and download the trimmed file.",
      ],
      howItWorks: {
        paragraphs: [
          "Your browser decodes the file into raw sound samples, which are the numbers that describe the waveform. Trimming means keeping only the samples between the start and end you chose. The tool draws the waveform from those samples so you can see where loud and quiet parts are, and it plays the selection by sending just those samples to your speakers.",
          "Exporting writes the kept samples into a new file. WAV is exact and uncompressed: 16-bit sound with the same sample rate and channels as the decoded audio, so it is large (about 10 megabytes per minute of stereo at 44.1 kHz) but loses nothing. MP3 is compressed with a small encoder that runs in your browser, which makes smaller files and discards some detail, at the bitrate you choose. The encoder is loaded only if you pick MP3.",
          "Which files you can open depends on your browser, because the browser does the decoding. MP3, WAV and OGG normally work everywhere, M4A and AAC work in most current browsers, and the sound track of an MP4 or WebM video can be opened too. If your browser cannot decode a file, the tool tells you instead of pretending. Because the audio is decoded in memory, very long recordings are limited; the tool declines files larger than 300 megabytes. Trimmed audio is re-encoded, so exporting to MP3 from an MP3 does lose a little quality.",
          "Trimming copies the section you select into a new audio file in your browser. Where the format allows, the cut is made without re-encoding, so the sound quality is exactly the original and the export is quick. The waveform you see is drawn from the actual audio peaks, which makes silences, intros and applause easy to spot: the quiet parts are where the wave flattens, and the content usually starts where it grows.",
        ],
        formula: "kept samples = sample rate × (end − start)\nWAV size ≈ sample rate × channels × 2 bytes × seconds",
      },
      examples: [
        { title: "A 30-second ringtone from a song", body: "Select the 30 seconds you like, add a one-second fade out and export as MP3 for a small file." },
        { title: "One answer from a long interview", body: "Zoom in on the waveform to find the pause before and after the answer, set start and end there and export as WAV to keep full quality." },
        { title: "A sound effect with silence removed", body: "Move the start marker to where the sound begins and the end marker just after it fades, then export." },
        { title: "A ringtone from a favourite song", body: "Select the 20 seconds of the chorus and export an MP3 that your phone can use as a ringtone." },
      ],
      useCases: [
        "Making a ringtone or an alert tone from a song or a recording.",
        "Cutting a quote or an answer out of an interview or a voice memo.",
        "Removing silence or unwanted noise from the beginning and end of a recording.",
        "Preparing short samples for videos, presentations and games.",
        "Cutting the silence and false starts from the beginning of a voice note or a podcast recording.",
      ],
      tips: [
        "Use the fade in and fade out to avoid a sudden click at the start and the end of the cut.",
        "Keep a copy of the original. The tool never changes it, but your exported file replaces nothing either, so you can try again.",
        "Zoom into the waveform at the cut points and place them in the natural pauses; a cut mid-word or mid-beat is the one listeners notice.",
      ],
      faqs: [
        { q: "Is my audio uploaded?", a: "No. The file is decoded, cut and saved in your browser and never leaves your device." },
        { q: "Which formats can I open?", a: "Whatever your browser can decode. MP3, WAV and OGG normally work, and M4A, AAC, FLAC and WebM audio work in many current browsers. If a file cannot be read, the tool says so." },
        { q: "Should I export WAV or MP3?", a: "WAV keeps everything but is large. MP3 is much smaller and fine for most uses. Pick 192 kbps or more for music and 128 kbps for speech." },
        { q: "Does trimming reduce the quality?", a: "Cutting does not change the sound itself. Exporting to WAV is exact, while exporting to MP3 compresses the audio again and discards a little detail." },
        { q: "Is there a size limit?", a: "Files over 300 MB are declined, because the browser has to hold the decoded audio in memory. Very long recordings may be slow on a phone." },
        { q: "Will trimming reduce the sound quality?", a: "When the audio is copied without re-encoding, no: the exported section is bit-for-bit the same sound. If you choose a different output format, it is encoded once from the original, which keeps any loss to a minimum." },
      ],
    },
  },
  Tool,
};
