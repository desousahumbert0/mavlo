/** Audio helpers: cutting sample arrays and writing 16-bit PCM WAV files. */
export const formatTime = (seconds: number): string => {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const rest = s - m * 60;
  return `${m}:${rest.toFixed(2).padStart(5, "0")}`;
};

/** Parses "83.5", "1:23.5" or "0:01:23" into seconds. Returns null for anything else. */
export function parseTime(text: string): number | null {
  const t = text.trim();
  if (!/^\d+(\.\d+)?$/.test(t) && !/^\d+:\d{1,2}(\.\d+)?$/.test(t) && !/^\d+:\d{1,2}:\d{1,2}(\.\d+)?$/.test(t)) return null;
  return t.split(":").reduce((acc, part) => acc * 60 + Number(part), 0);
}

export function sliceChannels(channels: Float32Array[], sampleRate: number, startSec: number, endSec: number): Float32Array[] {
  const length = channels[0]?.length ?? 0;
  const start = Math.max(0, Math.min(length, Math.round(startSec * sampleRate)));
  const end = Math.max(start, Math.min(length, Math.round(endSec * sampleRate)));
  return channels.map((c) => c.slice(start, end));
}

/** Linear fade in and out, applied in place. */
export function applyFades(channels: Float32Array[], sampleRate: number, fadeInSec: number, fadeOutSec: number): void {
  for (const c of channels) {
    const n = c.length;
    const fin = Math.min(n, Math.round(fadeInSec * sampleRate));
    const fout = Math.min(n, Math.round(fadeOutSec * sampleRate));
    for (let i = 0; i < fin; i++) c[i] *= i / fin;
    for (let i = 0; i < fout; i++) c[n - 1 - i] *= i / fout;
  }
}

export function encodeWav(channels: Float32Array[], sampleRate: number): Uint8Array {
  const numChannels = channels.length;
  const frames = channels[0]?.length ?? 0;
  const dataBytes = frames * numChannels * 2;
  const out = new Uint8Array(44 + dataBytes);
  const view = new DataView(out.buffer);
  const writeStr = (o: number, s: string) => [...s].forEach((ch, k) => view.setUint8(o + k, ch.charCodeAt(0)));
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataBytes, true);
  let o = 44;
  for (let i = 0; i < frames; i++) {
    for (let c = 0; c < numChannels; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(o, s < 0 ? Math.round(s * 32768) : Math.round(s * 32767), true);
      o += 2;
    }
  }
  return out;
}

/** Peak values per bucket, for drawing a waveform. */
export function waveformPeaks(channel: Float32Array, buckets: number): Float32Array {
  const peaks = new Float32Array(buckets);
  const size = Math.max(1, Math.floor(channel.length / buckets));
  for (let b = 0; b < buckets; b++) {
    let max = 0;
    const from = b * size;
    const to = Math.min(channel.length, from + size);
    for (let i = from; i < to; i++) max = Math.max(max, Math.abs(channel[i]));
    peaks[b] = max;
  }
  return peaks;
}
