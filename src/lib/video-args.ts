/** Builds the ffmpeg command lines for the video tools. Pure, so it can be tested without running ffmpeg. */
export type CompressQuality = "high" | "balanced" | "small";
export const CRF: Record<CompressQuality, number> = { high: 23, balanced: 28, small: 32 };
export const HEIGHTS = [null, 1080, 720, 480, 360] as const;
export type TargetHeight = (typeof HEIGHTS)[number];

export type CompressOptions = { quality: CompressQuality; height: TargetHeight; sourceHeight: number; removeAudio: boolean };

/** The target height only shrinks the video: it is ignored when the video is already that small or smaller. */
export function effectiveHeight(target: TargetHeight, sourceHeight: number): number | null {
  return target !== null && sourceHeight > target ? target : null;
}

export function compressArgs(inName: string, outName: string, o: CompressOptions): string[] {
  const h = effectiveHeight(o.height, o.sourceHeight);
  const args = ["-i", inName];
  // -2 keeps the width an even number, which H.264 requires.
  if (h !== null) args.push("-vf", `scale=-2:${h}`);
  args.push("-c:v", "libx264", "-preset", "veryfast", "-crf", String(CRF[o.quality]), "-pix_fmt", "yuv420p");
  if (o.removeAudio) args.push("-an");
  else args.push("-c:a", "aac", "-b:a", o.quality === "small" ? "96k" : "128k");
  args.push("-movflags", "+faststart", outName);
  return args;
}

export type TrimMode = "fast" | "exact";

export function trimArgs(inName: string, outName: string, start: number, end: number, mode: TrimMode): string[] {
  const t = (n: number) => (Math.round(n * 1000) / 1000).toString();
  const duration = t(end - start);
  if (mode === "fast") return ["-ss", t(start), "-i", inName, "-t", duration, "-c", "copy", "-avoid_negative_ts", "make_zero", outName];
  return ["-ss", t(start), "-i", inName, "-t", duration, "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", outName];
}

/** Containers that the fast (copy) cut can keep as they are. */
export const COPY_EXTENSIONS = ["mp4", "m4v", "mov", "webm", "mkv"];
export function trimOutputExt(fileName: string, mode: TrimMode): string {
  const ext = /\.([a-z0-9]{2,4})$/i.exec(fileName)?.[1]?.toLowerCase() ?? "mp4";
  return mode === "fast" && COPY_EXTENSIONS.includes(ext) ? ext : "mp4";
}
