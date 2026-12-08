/**
 * Small GIF89a encoder (no dependencies): global palette by median cut, optional
 * Floyd-Steinberg dithering, variable-width LZW and looping. Frames are RGBA pixel arrays.
 */
export type GifOptions = {
  delayMs: number;
  /** 0 = loop forever. */
  loop?: number;
  maxColors?: number;
  dither?: boolean;
  onProgress?: (framesDone: number, total: number) => void;
  /** Return true to stop; encodeGif then rejects with Error("cancelled"). */
  shouldCancel?: () => boolean;
};

const key15 = (r: number, g: number, b: number) => ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);

/** Builds up to `maxColors` palette entries (RGB triples) from a sample of all frames. */
export function buildPalette(frames: ArrayLike<number>[], maxColors: number): Uint8Array {
  const hist = new Uint32Array(32768);
  const sums = new Float64Array(32768 * 3);
  const totalPixels = frames.reduce((s, f) => s + f.length / 4, 0);
  const stride = Math.max(1, Math.floor(totalPixels / 400000));
  for (const f of frames) for (let p = 0; p < f.length; p += 4 * stride) {
      const k = key15(f[p], f[p + 1], f[p + 2]);
      hist[k]++;
      sums[k * 3] += f[p];
      sums[k * 3 + 1] += f[p + 1];
      sums[k * 3 + 2] += f[p + 2];
    }

  const bins: number[] = [];
  for (let k = 0; k < 32768; k++) if (hist[k] > 0) bins.push(k);
  const chan = (k: number, c: 0 | 1 | 2) => (c === 0 ? (k >> 10) & 31 : c === 1 ? (k >> 5) & 31 : k & 31);

  type Box = { keys: number[]; pop: number; range: number; axis: 0 | 1 | 2 };
  const measure = (keys: number[]): Box => {
    let pop = 0;
    const min = [31, 31, 31];
    const max = [0, 0, 0];
    for (const k of keys) {
      pop += hist[k];
      for (const c of [0, 1, 2] as const) {
        const v = chan(k, c);
        if (v < min[c]) min[c] = v;
        if (v > max[c]) max[c] = v;
      }
    }
    const ranges = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];
    const axis = (ranges[0] >= ranges[1] && ranges[0] >= ranges[2] ? 0 : ranges[1] >= ranges[2] ? 1 : 2) as 0 | 1 | 2;
    return { keys, pop, range: ranges[axis], axis };
  };

  const boxes: Box[] = [measure(bins)];
  while (boxes.length < maxColors) {
    let best = -1;
    let bestScore = -1;
    boxes.forEach((b, i) => {
      if (b.keys.length < 2) return;
      const score = b.pop * (b.range + 1);
      if (score > bestScore) (bestScore = score, (best = i));
    });
    if (best < 0) break;
    const box = boxes[best];
    const sorted = [...box.keys].sort((a, b) => chan(a, box.axis) - chan(b, box.axis));
    let acc = 0;
    let cut = 1;
    for (let i = 0; i < sorted.length - 1; i++) {
      acc += hist[sorted[i]];
      cut = i + 1;
      if (acc >= box.pop / 2) break;
    }
    boxes.splice(best, 1, measure(sorted.slice(0, cut)), measure(sorted.slice(cut)));
  }

  const palette = new Uint8Array(Math.max(1, boxes.length) * 3);
  boxes.forEach((b, i) => {
    let r = 0;
    let g = 0;
    let bl = 0;
    for (const k of b.keys) {
      r += sums[k * 3];
      g += sums[k * 3 + 1];
      bl += sums[k * 3 + 2];
    }
    const pop = Math.max(1, b.pop);
    palette[i * 3] = Math.min(255, Math.round(r / pop));
    palette[i * 3 + 1] = Math.min(255, Math.round(g / pop));
    palette[i * 3 + 2] = Math.min(255, Math.round(bl / pop));
  });
  return palette;
}

function makeMapper(palette: Uint8Array) {
  const n = palette.length / 3;
  const cache = new Int16Array(32768).fill(-1);
  return (r: number, g: number, b: number): number => {
    const k = key15(r, g, b);
    const hit = cache[k];
    if (hit >= 0) return hit;
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < n; i++) {
      const dr = palette[i * 3] - r;
      const dg = palette[i * 3 + 1] - g;
      const db = palette[i * 3 + 2] - b;
      const d = dr * dr * 3 + dg * dg * 4 + db * db * 2;
      if (d < bestD) (bestD = d, (best = i));
    }
    cache[k] = best;
    return best;
  };
}

function indexFrame(rgba: ArrayLike<number>, w: number, h: number, palette: Uint8Array, map: ReturnType<typeof makeMapper>, dither: boolean): Uint8Array {
  const out = new Uint8Array(w * h);
  if (!dither) {
    for (let p = 0, i = 0; i < out.length; i++, p += 4) out[i] = map(rgba[p], rgba[p + 1], rgba[p + 2]);
    return out;
  }
  let cur = new Float32Array((w + 2) * 3);
  let next = new Float32Array((w + 2) * 3);
  const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);
  for (let y = 0; y < h; y++) {
    next.fill(0);
    for (let x = 0; x < w; x++) {
      const p = (y * w + x) * 4;
      const e = (x + 1) * 3;
      const r = clamp(rgba[p] + cur[e]);
      const g = clamp(rgba[p + 1] + cur[e + 1]);
      const b = clamp(rgba[p + 2] + cur[e + 2]);
      const idx = map(r, g, b);
      out[y * w + x] = idx;
      const er = r - palette[idx * 3];
      const eg = g - palette[idx * 3 + 1];
      const eb = b - palette[idx * 3 + 2];
      for (let c = 0; c < 3; c++) {
        const err = c === 0 ? er : c === 1 ? eg : eb;
        cur[e + 3 + c] += (err * 7) / 16;
        next[e - 3 + c] += (err * 3) / 16;
        next[e + c] += (err * 5) / 16;
        next[e + 3 + c] += err / 16;
      }
    }
    [cur, next] = [next, cur];
  }
  return out;
}

export function lzwEncode(indices: Uint8Array, minCodeSize: number): Uint8Array {
  const clear = 1 << minCodeSize;
  const eoi = clear + 1;
  const out: number[] = [];
  let codeSize = minCodeSize + 1;
  let next = eoi + 1;
  let cur = 0;
  let bits = 0;
  let dict = new Map<number, number>();
  const emit = (code: number) => {
    cur |= code << bits;
    bits += codeSize;
    while (bits >= 8) {
      out.push(cur & 255);
      cur >>>= 8;
      bits -= 8;
    }
  };
  emit(clear);
  let prefix = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const k = indices[i];
    const key = (prefix << 8) | k;
    const found = dict.get(key);
    if (found !== undefined) {
      prefix = found;
      continue;
    }
    emit(prefix);
    if (next === 4096) {
      emit(clear);
      next = eoi + 1;
      codeSize = minCodeSize + 1;
      dict = new Map();
    } else {
      if (next >= 1 << codeSize) codeSize++;
      dict.set(key, next++);
    }
    prefix = k;
  }
  emit(prefix);
  if (next < 4096 && next >= 1 << codeSize) codeSize++;
  emit(eoi);
  if (bits > 0) out.push(cur & 255);
  return Uint8Array.from(out);
}

export async function encodeGif(frames: ArrayLike<number>[], width: number, height: number, opts: GifOptions): Promise<Uint8Array> {
  if (frames.length === 0) throw new Error("There are no frames to encode.");
  if (width < 1 || height < 1 || width > 65535 || height > 65535) throw new Error("The GIF dimensions are not valid.");
  for (const f of frames) if (f.length !== width * height * 4) throw new Error("A frame does not match the GIF dimensions.");
  const palette = buildPalette(frames, Math.min(256, Math.max(2, opts.maxColors ?? 256)));
  const count = palette.length / 3;
  const tableBits = Math.max(1, Math.ceil(Math.log2(count)));
  const minCodeSize = Math.max(2, tableBits);
  const map = makeMapper(palette);
  const delay = Math.min(65535, Math.max(2, Math.round(opts.delayMs / 10)));

  const parts: Uint8Array[] = [];
  const header = new Uint8Array(13 + (1 << tableBits) * 3 + 19);
  let o = 0;
  const put = (...b: number[]) => b.forEach((v) => (header[o++] = v));
  put(...[..."GIF89a"].map((c) => c.charCodeAt(0)));
  put(width & 255, width >> 8, height & 255, height >> 8, 0x80 | (7 << 4) | (tableBits - 1), 0, 0);
  header.set(palette, o);
  o += (1 << tableBits) * 3;
  put(0x21, 0xff, 0x0b, ...[..."NETSCAPE2.0"].map((c) => c.charCodeAt(0)), 3, 1, (opts.loop ?? 0) & 255, ((opts.loop ?? 0) >> 8) & 255, 0);
  parts.push(header.subarray(0, o));

  for (let f = 0; f < frames.length; f++) {
    if (opts.shouldCancel?.()) throw new Error("cancelled");
    const indices = indexFrame(frames[f], width, height, palette, map, opts.dither ?? false);
    const lzw = lzwEncode(indices, minCodeSize);
    const blocks: number[] = [];
    for (let i = 0; i < lzw.length; i += 255) {
      const chunk = lzw.subarray(i, i + 255);
      blocks.push(chunk.length, ...chunk);
    }
    const head = [0x21, 0xf9, 4, 0x04, delay & 255, delay >> 8, 0, 0, 0x2c, 0, 0, 0, 0, width & 255, width >> 8, height & 255, height >> 8, 0, minCodeSize];
    const frameBytes = new Uint8Array(head.length + blocks.length + 1);
    frameBytes.set(head, 0);
    frameBytes.set(blocks, head.length);
    parts.push(frameBytes);
    opts.onProgress?.(f + 1, frames.length);
    await new Promise((r) => setTimeout(r, 0));
  }
  parts.push(Uint8Array.of(0x3b));
  const total = parts.reduce((s, p) => s + p.length, 0);
  const out = new Uint8Array(total);
  let at = 0;
  for (const p of parts) (out.set(p, at), (at += p.length));
  return out;
}
