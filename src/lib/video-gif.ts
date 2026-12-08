/** Frame capture from a video file using the browser's own decoder (no FFmpeg, no server). */
export type VideoInfo = { duration: number; width: number; height: number };

export const MAX_FRAMES = 600;
export const MAX_MEMORY_MB = 600;

export const frameMemoryMB = (width: number, height: number, frames: number): number => (width * height * 4 * frames) / 1_000_000;
export const outputHeight = (info: VideoInfo, width: number): number => Math.max(1, Math.round((width * info.height) / info.width));

export async function loadVideo(file: File): Promise<{ video: HTMLVideoElement; url: string; info: VideoInfo }> {
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.src = url;
  try {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("timeout")), 20000);
      video.addEventListener("loadeddata", () => (clearTimeout(timer), resolve()), { once: true });
      video.addEventListener("error", () => (clearTimeout(timer), reject(new Error("unsupported"))), { once: true });
    });
  } catch {
    URL.revokeObjectURL(url);
    throw new Error("This browser cannot play this video, so it cannot read its frames. Try an MP4 (H.264) or WebM file, or another browser.");
  }
  if (!video.videoWidth || !video.videoHeight || !Number.isFinite(video.duration) || video.duration <= 0) {
    URL.revokeObjectURL(url);
    throw new Error("The video has no readable picture or its length is unknown.");
  }
  return { video, url, info: { duration: video.duration, width: video.videoWidth, height: video.videoHeight } };
}

function seek(video: HTMLVideoElement, t: number): Promise<void> {
  return new Promise((resolve, reject) => {
    if (Math.abs(video.currentTime - t) < 0.001 && video.readyState >= 2) return resolve();
    const timer = setTimeout(() => (video.removeEventListener("seeked", done), reject(new Error("The video stopped responding while reading frames."))), 15000);
    const done = () => (clearTimeout(timer), resolve());
    video.addEventListener("seeked", done, { once: true });
    video.currentTime = t;
  });
}

export type CaptureOptions = {
  start: number;
  end: number;
  fps: number;
  width: number;
  onProgress?: (done: number, total: number) => void;
  shouldCancel?: () => boolean;
};

export function plannedFrames(start: number, end: number, fps: number): number {
  return Math.max(1, Math.floor((end - start) * fps));
}

export async function captureFrames(video: HTMLVideoElement, o: CaptureOptions): Promise<{ frames: Uint8ClampedArray[]; width: number; height: number }> {
  const total = plannedFrames(o.start, o.end, o.fps);
  const width = Math.max(1, Math.round(o.width));
  const height = outputHeight({ duration: video.duration, width: video.videoWidth, height: video.videoHeight }, width);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Your browser could not create a drawing surface.");
  ctx.imageSmoothingQuality = "high";
  const frames: Uint8ClampedArray[] = [];
  const last = Math.max(0, video.duration - 0.05);
  for (let i = 0; i < total; i++) {
    if (o.shouldCancel?.()) throw new Error("cancelled");
    await seek(video, Math.min(last, o.start + i / o.fps));
    ctx.drawImage(video, 0, 0, width, height);
    frames.push(ctx.getImageData(0, 0, width, height).data);
    o.onProgress?.(i + 1, total);
  }
  return { frames, width, height };
}
