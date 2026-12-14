/**
 * ffmpeg.wasm in the browser (single-thread build, no special headers needed). The engine files are
 * copied from node_modules into /vendor/ffmpeg by scripts/copy-vendor.mjs and loaded from this site, so
 * no third party sees anything. The engine is large (about 30 MB) and is only fetched when a video tool is used.
 */
import type { FFmpeg } from "@ffmpeg/ffmpeg";

const BASE = "/vendor/ffmpeg";
let current: Promise<FFmpeg> | null = null;
let instance: FFmpeg | null = null;

async function asBlobUrl(url: string, type: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not load ${url}`);
  return URL.createObjectURL(new Blob([await res.arrayBuffer()], { type }));
}

/** Loads the engine once and reuses it. `onStatus` is called while the big files download. */
export function loadFfmpeg(): Promise<FFmpeg> {
  if (!current) {
    current = (async () => {
      const { FFmpeg } = await import("@ffmpeg/ffmpeg");
      const ff = new FFmpeg();
      const [coreURL, wasmURL] = await Promise.all([asBlobUrl(`${BASE}/ffmpeg-core.js`, "text/javascript"), asBlobUrl(`${BASE}/ffmpeg-core.wasm`, "application/wasm")]);
      await ff.load({ coreURL, wasmURL });
      instance = ff;
      return ff;
    })().catch((e) => {
      current = null;
      throw new Error("The video engine could not be loaded. Check your connection and reload the page.", { cause: e });
    });
  }
  return current;
}

/** Stops a running job and discards the engine; the next call to loadFfmpeg starts a fresh one. */
export function stopFfmpeg(): void {
  try {
    instance?.terminate();
  } catch {
    /* already stopped */
  }
  instance = null;
  current = null;
}

export type VideoJob = { input: File; args: (inName: string, outName: string) => string[]; outExt: string; onProgress: (fraction: number) => void };

/** Runs ffmpeg on a file and returns the output bytes. Rejects with Error("cancelled") after stopFfmpeg(). */
export async function runFfmpeg(job: VideoJob): Promise<Uint8Array> {
  const ff = await loadFfmpeg();
  const ext = /\.([a-z0-9]{2,4})$/i.exec(job.input.name)?.[1]?.toLowerCase() ?? "mp4";
  const inName = `input.${ext}`;
  const outName = `output.${job.outExt}`;
  const onProgress = ({ progress }: { progress: number }) => job.onProgress(Math.min(1, Math.max(0, progress)));
  ff.on("progress", onProgress);
  try {
    await ff.writeFile(inName, new Uint8Array(await job.input.arrayBuffer()));
    const code = await ff.exec(job.args(inName, outName));
    if (instance !== ff) throw new Error("cancelled");
    if (code !== 0) throw new Error("ffmpeg-failed");
    const data = await ff.readFile(outName);
    if (typeof data === "string") throw new Error("ffmpeg-failed");
    return data;
  } catch (e) {
    if (instance !== ff) throw new Error("cancelled");
    throw e;
  } finally {
    try {
      ff.off("progress", onProgress);
      await ff.deleteFile(inName);
      await ff.deleteFile(outName);
    } catch {
      /* the engine may have been stopped */
    }
  }
}

export const MAX_VIDEO_MB = 1024;
export const WARN_VIDEO_MB = 300;
