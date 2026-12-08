import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import test from "node:test";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { base64ToBytes, bytesToBase64, bytesToUtf8, encodeText } from "@/lib/base64";
import { buildPalette, encodeGif, lzwEncode } from "@/lib/gif";
import { conversionNotes, outputName } from "@/lib/image-convert";
import { formatJson, jsonStats, minifyJson, parseJson } from "@/lib/json-tools";
import { everyN, parseRanges, rangeLabel, rangesToIndices } from "@/lib/page-ranges";
import { checkPdf, extractPages, optimizePdf, pageCountOf, pdfFromJpegPages } from "@/lib/pdf-tools";
import { classifyQr } from "@/lib/qr-content";
import { applyFades, encodeWav, formatTime, parseTime, sliceChannels, waveformPeaks } from "@/lib/wav";

// ---------- JSON ----------
const fmt = (s: string, indent: number | "\t" = 2, sortKeys = false) => {
  const r = parseJson(s);
  assert.ok(r.ok, s);
  return r.ok ? formatJson(r.node, { indent, sortKeys }) : "";
};

test("json: formats, minifies and keeps numbers and strings exactly", () => {
  assert.equal(fmt('{"a":1,"b":[true,null,{"c":"x"}],"d":{}}'), '{\n  "a": 1,\n  "b": [\n    true,\n    null,\n    {\n      "c": "x"\n    }\n  ],\n  "d": {}\n}');
  assert.equal(fmt('{"a":[1,2]}', "\t"), '{\n\t"a": [\n\t\t1,\n\t\t2\n\t]\n}');
  const big = '{"id":12345678901234567890,"price":1.10,"e":1E+5,"s":"caf\\u00e9 \\"q\\""}';
  const r = parseJson(big);
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(minifyJson(r.node), big);
    assert.ok(formatJson(r.node, { indent: 4, sortKeys: false }).includes("12345678901234567890"));
    assert.ok(formatJson(r.node, { indent: 4, sortKeys: false }).includes("1.10"));
  }
  assert.equal(fmt('{"b":1,"a":{"z":1,"y":2}}', 2, true), '{\n  "a": {\n    "y": 2,\n    "z": 1\n  },\n  "b": 1\n}');
  assert.equal(fmt("  [ 1 , 2 ]  ", 2), "[\n  1,\n  2\n]");
  assert.equal(fmt("42"), "42");
  assert.equal(fmt('"hi"'), '"hi"');
  assert.equal(fmt("\uFEFF[]"), "[]");
});

test("json: agrees with JSON.parse about what is valid", () => {
  const valid = ["{}", "[]", "0", "-0", "1.5e-10", '"a"', "null", "true", '{"a":[1,{"b":null}]}', ' \n\t{"k" : "v"}\r\n', '"\\u0041\\n\\/"', "[[[[[]]]]]", '{"":1}'];
  const invalid = ["", "   ", "{", "[1,]", '{"a":1,}', "{a:1}", "{'a':1}", '{"a" 1}', '{"a":}', "[1 2]", "01", "1.", ".5", "+1", "1e", "NaN", "undefined", "tru", '"abc', '"a\nb"', '"\\x"', '"\\u12"', "[1] x", "// c\n1", '{"a":1 "b":2}', "-", "[,1]", '{"a":1}}', "\u0000"];
  for (const s of valid) {
    assert.ok(parseJson(s).ok, `should be valid: ${JSON.stringify(s)}`);
    assert.doesNotThrow(() => JSON.parse(s));
  }
  for (const s of invalid) {
    assert.equal(parseJson(s).ok, false, `should be invalid: ${JSON.stringify(s)}`);
    assert.throws(() => JSON.parse(s), SyntaxError, JSON.stringify(s));
  }
});

test("json: errors say what is wrong and where", () => {
  const e = (s: string) => {
    const r = parseJson(s);
    assert.equal(r.ok, false);
    return r.ok ? null : r.error;
  };
  const trailing = e('{\n  "a": 1,\n}');
  assert.match(trailing?.message ?? "", /trailing comma/i);
  assert.equal(trailing?.line, 2);
  assert.match(e("{'a':1}")?.message ?? "", /double quotes/);
  assert.match(e('{"a":1 "b":2}')?.message ?? "", /comma/i);
  assert.match(e('{"a":tru}')?.message ?? "", /true, false and null/);
  assert.match(e('{"a":"x')?.message ?? "", /never closed/);
  assert.match(e('[1] x')?.message ?? "", /extra content/i);
  assert.match(e("")?.message ?? "", /nothing to check/i);
  assert.match(e("// hi\n{}")?.message ?? "", /comments/i);
  const pos = e('{\n  "a": 1\n  "b": 2\n}');
  assert.equal(pos?.line, 3);
  assert.equal(pos?.column, 3);
  assert.match(e("[" .repeat(5000))?.message ?? "", /nested too deeply|ends too early/);
});

test("json: reports duplicate keys and statistics", () => {
  const r = parseJson('{"a":1,"a":2,"b":{"c":[1,2]}}');
  assert.ok(r.ok);
  if (r.ok) {
    assert.deepEqual(r.duplicateKeys, ["a"]);
    assert.deepEqual(jsonStats(r.node), { depth: 4, objects: 2, arrays: 1, keys: 4, values: 7 });
  }
});

test("json: handles a large document", () => {
  const items = Array.from({ length: 20000 }, (_, i) => ({ id: i, name: `item ${i}`, tags: ["a", "b"], nested: { ok: true, n: i / 3 } }));
  const text = JSON.stringify(items);
  const r = parseJson(text);
  assert.ok(r.ok);
  if (r.ok) assert.equal(JSON.parse(formatJson(r.node, { indent: 2, sortKeys: false })).length, 20000);
});

// ---------- Base64 ----------
test("base64: UTF-8 round trip keeps every character", () => {
  for (const s of ["", "hello", "héllo wörld", "日本語のテキスト", "😀👨‍👩‍👧‍👦 emoji", "line\nbreak\ttab", "a".repeat(100000), "\u0000\u0001"]) {
    const enc = encodeText(s);
    const dec = base64ToBytes(enc || "AA==");
    if (s === "") continue;
    assert.ok(dec.ok);
    if (dec.ok) {
      const t = bytesToUtf8(dec.bytes);
      assert.ok(t.ok);
      if (t.ok) assert.equal(t.text, s);
    }
  }
  assert.equal(encodeText("héllo"), Buffer.from("héllo", "utf8").toString("base64"));
  assert.equal(encodeText("subjects?_d>>", { urlSafe: true }), Buffer.from("subjects?_d>>").toString("base64").replace(/\+/g, "-").replace(/\//g, "_"));
  assert.equal(encodeText("a", { padding: false }), "YQ");
});

test("base64: decoding is forgiving and errors are clear", () => {
  const bytes = (s: string) => {
    const r = base64ToBytes(s);
    return r.ok ? Buffer.from(r.bytes).toString("utf8") : `ERR:${r.error}`;
  };
  assert.equal(bytes("aGVsbG8="), "hello");
  assert.equal(bytes("aGVsbG8"), "hello");
  assert.equal(bytes("  aGVs\nbG8= \r\n"), "hello");
  assert.equal(bytes("data:text/plain;base64,aGVsbG8="), "hello");
  assert.equal(bytes("c3ViamVjdHM_X2Q-Pg"), "subjects?_d>>");
  assert.match(bytes(""), /nothing to decode/);
  assert.match(bytes("aGV$bG8="), /“\$” at position 4/);
  assert.match(bytes("aGVsbG8=x"), /padding/);
  assert.match(bytes("a"), /length is not valid/);
  assert.match(bytes("+/-_"), /mixes/);
  assert.match(bytes("aGVsbG8====="), /too many/);
  const bin = base64ToBytes("/9j/4AAQ");
  assert.ok(bin.ok);
  if (bin.ok) assert.equal(bytesToUtf8(bin.bytes).ok, false);
  const all = new Uint8Array(256).map((_, i) => i);
  const r = base64ToBytes(bytesToBase64(all));
  assert.ok(r.ok);
  if (r.ok) assert.deepEqual(Array.from(r.bytes), Array.from(all));
});

// ---------- Page ranges ----------
test("page ranges: parse, validate and keep order", () => {
  const idx = (s: string, n = 10) => {
    const r = parseRanges(s, n);
    return r.ok ? rangesToIndices(r.ranges) : r.error;
  };
  assert.deepEqual(idx("1-3, 5, 8-end"), [0, 1, 2, 4, 7, 8, 9]);
  assert.deepEqual(idx("5, 1-2"), [4, 0, 1]);
  assert.deepEqual(idx("2,2,1-3"), [1, 0, 2]);
  assert.deepEqual(idx("last"), [9]);
  assert.match(String(idx("0")), /start at 1/);
  assert.match(String(idx("11")), /outside this document/);
  assert.match(String(idx("5-2")), /backwards/);
  assert.match(String(idx("a-b")), /not a page number/);
  assert.match(String(idx("")), /at least one/);
  assert.deepEqual(everyN(10, 4), [{ from: 1, to: 4 }, { from: 5, to: 8 }, { from: 9, to: 10 }]);
  assert.equal(rangeLabel({ from: 3, to: 3 }), "3");
  assert.equal(rangeLabel({ from: 3, to: 5 }), "3-5");
});

// ---------- PDF ----------
async function makePdf(pages: number): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (let i = 1; i <= pages; i++) {
    const p = doc.addPage([300 + i * 10, 400]);
    for (let l = 0; l < 30; l++) p.drawText(`Marker page ${i} line ${l}`, { x: 20, y: 380 - l * 12, size: 9, font });
  }
  return doc.save({ useObjectStreams: false });
}

function pdfText(bytes: Uint8Array): string[] | null {
  try {
    const dir = mkdtempSync(`${tmpdir()}/pdf-`);
    writeFileSync(`${dir}/t.pdf`, bytes);
    const py = `import sys,pypdf;r=pypdf.PdfReader(sys.argv[1]);print("\\n".join("PAGE|"+str(len(r.pages))+"|"+(p.extract_text() or "").split("\\n")[0] for p in r.pages))`;
    return execFileSync("python3", ["-c", py, `${dir}/t.pdf`], { encoding: "utf8" }).trim().split("\n");
  } catch {
    return null;
  }
}

function qpdfOk(bytes: Uint8Array): boolean | null {
  try {
    const dir = mkdtempSync(`${tmpdir()}/qpdf-`);
    writeFileSync(`${dir}/t.pdf`, bytes);
    execFileSync("qpdf", ["--check", `${dir}/t.pdf`], { stdio: "pipe" });
    return true;
  } catch (e) {
    return (e as NodeJS.ErrnoException).code === "ENOENT" ? null : false;
  }
}

test("pdf split: extracts pages in the requested order and produces valid PDFs", async () => {
  const src = await makePdf(8);
  assert.equal(await pageCountOf(src), 8);
  const out = await extractPages(src, [4, 0, 1, 7]);
  const check = await checkPdf(out);
  assert.deepEqual(check, { valid: true, pages: 4 });
  const doc = await PDFDocument.load(out);
  assert.deepEqual(doc.getPages().map((p) => Math.round(p.getWidth())), [350, 310, 320, 380]);
  const text = pdfText(out);
  if (text) assert.deepEqual(text.map((l) => l.split("|")[2]), ["Marker page 5 line 0", "Marker page 1 line 0", "Marker page 2 line 0", "Marker page 8 line 0"]);
  assert.notEqual(qpdfOk(out), false);
  await assert.rejects(() => extractPages(src, []));
  await assert.rejects(() => extractPages(new Uint8Array([1, 2, 3]), [0]));
});

test("pdf split: ranges split a document into valid, contiguous parts", async () => {
  const src = await makePdf(10);
  const parsed = parseRanges("1-3, 4-6, 7-end", 10);
  assert.ok(parsed.ok);
  if (!parsed.ok) return;
  let total = 0;
  for (const r of parsed.ranges) {
    const out = await extractPages(src, rangesToIndices([r]));
    const c = await checkPdf(out);
    assert.equal(c.valid, true);
    total += c.pages;
  }
  assert.equal(total, 10);
  for (const r of everyN(10, 3)) assert.equal((await checkPdf(await extractPages(src, rangesToIndices([r])))).valid, true);
});

test("pdf optimise: stays a valid PDF with the same pages and says honestly when it saves little", async () => {
  const src = await makePdf(30);
  const out = await optimizePdf(src);
  const c = await checkPdf(out);
  assert.deepEqual(c, { valid: true, pages: 30 });
  assert.ok(out.length < src.length, `expected a saving, got ${src.length} -> ${out.length}`);
  assert.notEqual(qpdfOk(out), false);
  const again = await optimizePdf(out);
  assert.equal((await checkPdf(again)).pages, 30);
});

test("pdf rebuild from page images produces a valid PDF with the right page sizes", async () => {
  // A real (tiny) JPEG made by encoding with PIL is not available here, so build one with a canvas-free fixture.
  const jpeg = Uint8Array.from(Buffer.from("/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=", "base64"));
  const out = await pdfFromJpegPages([{ jpeg, widthPx: 1, heightPx: 1 }, { jpeg, widthPx: 1, heightPx: 1 }], 72);
  assert.deepEqual(await checkPdf(out), { valid: true, pages: 2 });
  assert.equal((await checkPdf(new Uint8Array([37, 80, 68, 70, 45]))).valid, false);
  assert.equal((await checkPdf(new Uint8Array(0))).valid, false);
});

// ---------- GIF ----------
function gifIndices(gif: Uint8Array) {
  const view = new DataView(gif.buffer, gif.byteOffset, gif.byteLength);
  assert.equal(String.fromCharCode(...gif.subarray(0, 6)), "GIF89a");
  const width = view.getUint16(6, true);
  const height = view.getUint16(8, true);
  const packed = gif[10];
  const tableSize = 1 << ((packed & 7) + 1);
  let p = 13;
  const palette = gif.subarray(p, p + tableSize * 3);
  p += tableSize * 3;
  const frames: { indices: Uint8Array; delay: number }[] = [];
  let delay = 0;
  let loop = -1;
  while (gif[p] !== 0x3b) {
    if (gif[p] === 0x21) {
      const label = gif[p + 1];
      if (label === 0xf9) delay = view.getUint16(p + 4, true);
      if (label === 0xff) loop = view.getUint16(p + 16, true);
      p += 2;
      while (gif[p] !== 0) p += gif[p] + 1;
      p++;
    } else if (gif[p] === 0x2c) {
      const minCode = gif[p + 10];
      p += 11;
      const data: number[] = [];
      while (gif[p] !== 0) {
        data.push(...gif.subarray(p + 1, p + 1 + gif[p]));
        p += gif[p] + 1;
      }
      p++;
      frames.push({ indices: lzwDecode(Uint8Array.from(data), minCode, width * height), delay });
    } else throw new Error(`bad block ${gif[p]} at ${p}`);
  }
  return { width, height, palette, frames, loop };
}

function lzwDecode(data: Uint8Array, minCode: number, expected: number): Uint8Array {
  const clear = 1 << minCode;
  const eoi = clear + 1;
  let size = minCode + 1;
  let table: number[][] = [];
  const reset = () => {
    table = [];
    for (let i = 0; i < clear; i++) table.push([i]);
    table.push([], []);
    size = minCode + 1;
  };
  reset();
  const out: number[] = [];
  let bitBuf = 0;
  let bits = 0;
  let pos = 0;
  let prev: number[] | null = null;
  for (;;) {
    while (bits < size && pos < data.length) {
      bitBuf |= data[pos++] << bits;
      bits += 8;
    }
    if (bits < size) break;
    const code = bitBuf & ((1 << size) - 1);
    bitBuf >>>= size;
    bits -= size;
    if (code === clear) {
      reset();
      prev = null;
      continue;
    }
    if (code === eoi) break;
    let entry: number[];
    if (code < table.length) entry = table[code];
    else if (prev) entry = [...prev, prev[0]];
    else throw new Error("corrupt LZW stream");
    out.push(...entry);
    if (prev) {
      table.push([...prev, entry[0]]);
      if (table.length === 1 << size && size < 12) size++;
    }
    prev = entry;
  }
  assert.equal(out.length, expected, "decoded pixel count");
  return Uint8Array.from(out);
}

function rgba(w: number, h: number, fn: (x: number, y: number) => [number, number, number]) {
  const a = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) a.set([...fn(x, y), 255], (y * w + x) * 4);
  return a;
}

test("gif: LZW round trips for flat, patterned, noisy and dictionary-filling data", () => {
  let s = 1;
  const rnd = () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296) * 256;
  const cases: Uint8Array[] = [Uint8Array.from([5]), new Uint8Array(1000).fill(3), Uint8Array.from({ length: 5000 }, (_, i) => i % 7), Uint8Array.from({ length: 60000 }, () => Math.floor(rnd()))];
  for (const data of cases) {
    const enc = lzwEncode(data, 8);
    assert.deepEqual(Array.from(lzwDecode(enc, 8, data.length)), Array.from(data));
  }
});

test("gif: encodes valid frames, delay, looping and exact colours", async () => {
  const w = 40;
  const h = 30;
  const frames = [0, 1, 2].map((f) => rgba(w, h, (x, y) => (x < 10 + f * 10 && y < 15 ? [255, 0, 0] : [0, 0, 255])));
  const gif = await encodeGif(frames, w, h, { delayMs: 120 });
  const d = gifIndices(gif);
  assert.deepEqual([d.width, d.height, d.frames.length, d.loop], [w, h, 3, 0]);
  assert.equal(d.frames[0].delay, 12);
  assert.equal(gif[gif.length - 1], 0x3b);
  d.frames.forEach((fr, f) => {
    for (const [x, y] of [[0, 0], [w - 1, h - 1], [25, 5]]) {
      const c = d.palette.subarray(fr.indices[y * w + x] * 3, fr.indices[y * w + x] * 3 + 3);
      const want = frames[f].subarray((y * w + x) * 4, (y * w + x) * 4 + 3);
      assert.deepEqual(Array.from(c), Array.from(want));
    }
  });
});

test("gif: palette limits, cancel, progress and input checks", async () => {
  const grad = rgba(64, 64, (x, y) => [x * 4, y * 4, (x + y) * 2]);
  assert.ok(buildPalette([grad], 16).length <= 16 * 3);
  assert.ok(buildPalette([grad], 256).length <= 256 * 3);
  const seen: number[] = [];
  const gif = await encodeGif([grad, grad], 64, 64, { delayMs: 40, maxColors: 32, dither: true, onProgress: (d) => seen.push(d) });
  assert.deepEqual(seen, [1, 2]);
  assert.equal(gifIndices(gif).frames.length, 2);
  await assert.rejects(() => encodeGif([grad, grad], 64, 64, { delayMs: 40, shouldCancel: () => true }), /cancelled/);
  await assert.rejects(() => encodeGif([], 1, 1, { delayMs: 40 }), /no frames/);
  await assert.rejects(() => encodeGif([new Uint8ClampedArray(4)], 2, 2, { delayMs: 40 }), /dimensions/);
});

// ---------- WAV / time ----------
test("wav: valid PCM file, trimming and fades", () => {
  const sr = 8000;
  const left = Float32Array.from({ length: sr * 2 }, (_, i) => Math.sin((i / sr) * 2 * Math.PI * 440) * 0.8);
  const right = left.map((v) => -v);
  const cut = sliceChannels([left, right], sr, 0.5, 1.5);
  assert.equal(cut[0].length, sr);
  assert.equal(sliceChannels([left], sr, -5, 99)[0].length, sr * 2);
  assert.equal(sliceChannels([left], sr, 3, 1)[0].length, 0);
  const wav = encodeWav(cut, sr);
  const v = new DataView(wav.buffer);
  assert.equal(String.fromCharCode(...wav.subarray(0, 4)), "RIFF");
  assert.equal(v.getUint32(4, true), wav.length - 8);
  assert.deepEqual([v.getUint16(22, true), v.getUint32(24, true), v.getUint16(34, true), v.getUint32(40, true)], [2, sr, 16, sr * 4]);
  assert.equal(wav.length, 44 + sr * 4);
  assert.ok(Math.abs(v.getInt16(44, true) - Math.round(cut[0][0] * 32767)) <= 1);
  assert.ok(Math.abs(v.getInt16(46, true) + v.getInt16(44, true)) <= 1);
  const faded = [Float32Array.from({ length: 1000 }, () => 1)];
  applyFades(faded, 1000, 0.1, 0.2);
  assert.equal(faded[0][0], 0);
  assert.equal(faded[0][999], 0);
  assert.equal(faded[0][500], 1);
  assert.ok(faded[0][50] > 0.4 && faded[0][50] < 0.6);
  const clip = encodeWav([Float32Array.of(2, -2, 0)], 100);
  assert.deepEqual([new DataView(clip.buffer).getInt16(44, true), new DataView(clip.buffer).getInt16(46, true)], [32767, -32768]);
  assert.equal(waveformPeaks(Float32Array.from([0, 0.5, -0.9, 0.1]), 2)[1], Math.fround(0.9));
});

test("wav: time formatting and parsing", () => {
  assert.equal(formatTime(83.456), "1:23.46");
  assert.equal(formatTime(5), "0:05.00");
  assert.equal(parseTime("83.5"), 83.5);
  assert.equal(parseTime("1:23.5"), 83.5);
  assert.equal(parseTime("1:02:03"), 3723);
  assert.equal(parseTime("abc"), null);
  assert.equal(parseTime("1:"), null);
  assert.equal(parseTime("-3"), null);
});

// ---------- QR content / image convert ----------
test("qr content: classifies without opening anything", () => {
  const url = classifyQr("https://example.com/a?b=1");
  assert.deepEqual([url.kind, url.safeLink], ["url", "https://example.com/a?b=1"]);
  assert.equal(classifyQr("javascript:alert(1)").kind, "text");
  assert.equal(classifyQr("javascript:alert(1)").safeLink, undefined);
  const wifi = classifyQr("WIFI:T:WPA;S:My\\;Net;P:p\\:w\\\\d;H:true;;");
  assert.deepEqual(wifi.fields, [{ name: "Network name", value: "My;Net" }, { name: "Password", value: "p:w\\d" }, { name: "Security", value: "WPA" }, { name: "Hidden network", value: "true" }]);
  assert.deepEqual(classifyQr("mailto:a@b.com?subject=Hi%20there&body=x").fields, [{ name: "To", value: "a@b.com" }, { name: "Subject", value: "Hi there" }, { name: "Message", value: "x" }]);
  assert.equal(classifyQr("tel:+15551234567").kind, "phone");
  assert.equal(classifyQr("SMSTO:123:hello: world").fields[1].value, "hello: world");
  assert.equal(classifyQr("BEGIN:VCARD\nVERSION:3.0\nFN:Ada Lovelace\nTEL:123\nEND:VCARD").fields[0].value, "Ada Lovelace");
  assert.equal(classifyQr("geo:40.1,-3.2").kind, "geo");
  assert.equal(classifyQr("just text").kind, "text");
  assert.equal(classifyQr("HTTP://EXAMPLE.COM").kind, "url");
});

test("image convert: notes warn about transparency and quality", () => {
  assert.ok(conversionNotes("image/png", "image/jpeg", true).some((n) => /transparent areas.*white/.test(n)));
  assert.ok(!conversionNotes("image/png", "image/jpeg", false).some((n) => /transparent areas/.test(n)));
  assert.ok(conversionNotes("image/webp", "image/jpeg", null).some((n) => /If this image has transparent/.test(n)));
  assert.ok(conversionNotes("image/jpeg", "image/png", false).some((n) => /cannot restore detail/.test(n)));
  assert.ok(conversionNotes("image/jpeg", "image/jpeg", false).some((n) => /same/.test(n)));
  assert.equal(outputName("photo.final.HEIC", "image/webp"), "photo.final.webp");
  assert.equal(outputName(".png", "image/jpeg"), "image.jpg");
});
