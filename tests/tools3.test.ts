import assert from "node:assert/strict";
import test from "node:test";
import { bmi, categoryOf, feetInchesToCm, healthyWeightRange, inputProblem, poundsToKg } from "@/lib/bmi";
import { fitRect, moveRect, resizeRect, ratioValue } from "@/lib/crop";
import { amortize, loanProblem, monthlyPayment, scheduleToCsv } from "@/lib/loan";
import { blocksToDocx } from "@/lib/pdf-docx";
import { bodySizeOf, pageToBlocks, type TextItem } from "@/lib/pdf-text";
import { inkBounds, whiteToTransparent } from "@/lib/signature";
import { clothingTable, convertClothing, convertShoe, shoeSizes } from "@/lib/sizes";
import { compressArgs, effectiveHeight, trimArgs, trimOutputExt } from "@/lib/video-args";

// ---------- BMI ----------
test("bmi: formula, categories and healthy range", () => {
  assert.ok(Math.abs((bmi(70, 175) as number) - 22.857) < 0.001);
  assert.equal(bmi(0, 175), null);
  assert.equal(categoryOf(18.4), "underweight-mild");
  assert.equal(categoryOf(18.5), "normal");
  assert.equal(categoryOf(24.99), "normal");
  assert.equal(categoryOf(25), "overweight");
  assert.equal(categoryOf(30), "obese-1");
  assert.equal(categoryOf(35), "obese-2");
  assert.equal(categoryOf(40), "obese-3");
  assert.equal(categoryOf(15), "underweight-severe");
  const r = healthyWeightRange(180);
  assert.ok(Math.abs(r.minKg - 59.94) < 0.01 && Math.abs(r.maxKg - 80.676) < 0.01);
  assert.ok(Math.abs(feetInchesToCm(5, 10) - 177.8) < 1e-9);
  assert.ok(Math.abs(poundsToKg(154.32) - 70.0) < 0.01);
  assert.equal(inputProblem(70, 175), null);
  assert.equal(inputProblem(5, 175), "weight");
  assert.equal(inputProblem(70, 17), "height");
});

// ---------- Loan ----------
test("loan: known instalment and a schedule that closes at zero", () => {
  // 200,000 at 5% over 30 years: the standard textbook payment is 1073.64
  assert.ok(Math.abs(monthlyPayment(200000, 5, 360) - 1073.64) < 0.01);
  const res = amortize({ principal: 200000, annualRatePercent: 5, months: 360 });
  assert.equal(res.rows.length, 360);
  assert.equal(res.rows[359].balance, 0);
  assert.ok(Math.abs(res.rows[0].interest - 833.33) < 0.01);
  assert.ok(Math.abs(res.totalPaid - res.totalInterest - 200000) < 0.01);
  assert.ok(Math.abs(res.totalInterest - 186511.57) < 5, `interest ${res.totalInterest}`);
});

test("loan: zero rate, extra payments and validation", () => {
  const z = amortize({ principal: 1200, annualRatePercent: 0, months: 12 });
  assert.equal(z.payment, 100);
  assert.equal(z.totalInterest, 0);
  const base = amortize({ principal: 10000, annualRatePercent: 6, months: 60 });
  const extra = amortize({ principal: 10000, annualRatePercent: 6, months: 60, extraMonthly: 100 });
  assert.ok(extra.monthsToPayoff < base.monthsToPayoff);
  assert.ok(extra.totalInterest < base.totalInterest);
  assert.equal(extra.rows[extra.rows.length - 1].balance, 0);
  // every row: payment = interest + principal
  for (const r of extra.rows) assert.ok(Math.abs(r.payment - r.interest - r.principal) < 0.011);
  assert.equal(loanProblem({ principal: 0, annualRatePercent: 5, months: 12 }), "principal");
  assert.equal(loanProblem({ principal: 1000, annualRatePercent: -1, months: 12 }), "rate");
  assert.equal(loanProblem({ principal: 1000, annualRatePercent: 5, months: 0 }), "term");
  assert.equal(loanProblem({ principal: 1000, annualRatePercent: 5, months: 12 }), null);
  assert.ok(scheduleToCsv(z.rows).startsWith("month,payment,interest,principal,balance\n1,100,0,100,1100"));
});

// ---------- Sizes ----------
test("sizes: shoe equivalences match common charts", () => {
  const m = convertShoe("men", "us", 9);
  assert.ok(m && m.uk === 8 && m.eu === 42.5 && Math.abs(m.cm - 26.7) < 0.1, JSON.stringify(m));
  const m7 = convertShoe("men", "eu", 40);
  assert.ok(m7 && m7.us === 7 && m7.uk === 6);
  const w8 = shoeSizes("women").find((s) => s.us === 8);
  assert.ok(w8 && w8.uk === 6 && w8.eu === 39, JSON.stringify(w8));
  assert.equal(convertShoe("men", "eu", 80), null);
  assert.ok(shoeSizes("men").length > 15);
});

test("sizes: clothing tables are consistent and convert both ways", () => {
  for (const g of ["men", "women"] as const) {
    const t = clothingTable(g);
    assert.equal(new Set(t.map((r) => r.eu)).size, t.length);
    for (const r of t) assert.equal(convertClothing(g, "letter", r.letter), r);
  }
  assert.equal(convertClothing("women", "uk", 10)?.eu, 38);
  assert.equal(convertClothing("women", "eu", 36)?.letter, "S");
  assert.equal(convertClothing("men", "eu", 50)?.letter, "M");
  assert.equal(convertClothing("men", "eu", 51), null);
});

// ---------- Crop ----------
test("crop: ratios fit and stay inside the image", () => {
  const sq = fitRect(1000, 600, ratioValue("1:1"));
  assert.deepEqual(sq, { x: 200, y: 0, w: 600, h: 600 });
  const wide = fitRect(600, 1000, ratioValue("16:9"));
  assert.ok(Math.abs(wide.w / wide.h - 16 / 9) < 1e-9 && wide.x === 0 && wide.w === 600);
  assert.deepEqual(fitRect(800, 600, null), { x: 0, y: 0, w: 800, h: 600 });
  const moved = moveRect({ x: 10, y: 10, w: 100, h: 100 }, -50, 900, 400, 300);
  assert.deepEqual(moved, { x: 0, y: 200, w: 100, h: 100 });
});

test("crop: resizing keeps the ratio and the opposite corner fixed", () => {
  const r0 = { x: 100, y: 100, w: 200, h: 200 };
  const r1 = resizeRect(r0, "se", 500, 350, 1000, 800, 1);
  assert.equal(r1.x, 100);
  assert.equal(r1.y, 100);
  assert.ok(Math.abs(r1.w - r1.h) < 1e-9 && r1.w === 400);
  const r2 = resizeRect(r0, "nw", 0, 0, 1000, 800, null);
  assert.deepEqual(r2, { x: 0, y: 0, w: 300, h: 300 });
  const r3 = resizeRect(r0, "se", 5000, 5000, 1000, 800, 16 / 9);
  assert.ok(r3.x + r3.w <= 1000.0001 && r3.y + r3.h <= 800.0001 && Math.abs(r3.w / r3.h - 16 / 9) < 1e-9);
  const tiny = resizeRect(r0, "se", 100, 100, 1000, 800, null);
  assert.ok(tiny.w >= 16 && tiny.h >= 16);
});

// ---------- Signature ----------
test("signature: ink bounds and white removal", () => {
  const w = 6;
  const h = 4;
  const px = new Uint8ClampedArray(w * h * 4);
  assert.equal(inkBounds(px, w, h), null);
  const set = (x: number, y: number) => (px[(y * w + x) * 4 + 3] = 255);
  set(1, 1);
  set(4, 2);
  assert.deepEqual(inkBounds(px, w, h), { x: 1, y: 1, w: 4, h: 2 });
  const img = new Uint8ClampedArray([255, 255, 255, 255, 10, 10, 120, 255, 190, 190, 190, 255]);
  whiteToTransparent(img, 0.6);
  assert.equal(img[3], 0, "white becomes transparent");
  assert.equal(img[7], 255, "dark ink stays opaque");
  assert.ok(img[11] > 0 && img[11] < 255, "mid grey is partly transparent");
});

// ---------- PDF text -> blocks ----------
const it = (str: string, x: number, y: number, size = 11, width = str.length * size * 0.5): TextItem => ({ str, x, y, size, width });

test("pdf text: headings, paragraphs, bullets and hyphenation", () => {
  const items: TextItem[] = [
    it("Annual Report", 72, 740, 24),
    it("This is the first line of a", 72, 700),
    it("paragraph that continues here.", 72, 686),
    it("A second paragraph starts after a gap.", 72, 640),
    it("• First point", 72, 610),
    it("• Second point", 72, 596),
    it("exam-", 72, 560),
    it("ple of hyphenation.", 72, 546),
  ];
  const blocks = pageToBlocks(items, 11);
  assert.deepEqual(
    blocks.map((b) => b.kind),
    ["heading1", "paragraph", "paragraph", "bullet", "bullet", "paragraph"],
  );
  assert.equal(blocks[1].text, "This is the first line of a paragraph that continues here.");
  assert.equal(blocks[3].text, "First point");
  assert.equal(blocks[5].text, "example of hyphenation.");
});

test("pdf text: words on one line are joined in reading order; body size is the most common", () => {
  const line = pageToBlocks([it("World", 100, 500, 11, 30), it("Hello", 60, 500, 11, 30)], 11);
  assert.equal(line[0].text, "Hello World");
  assert.equal(bodySizeOf([[it("a".repeat(100), 0, 0, 11), it("Title", 0, 0, 20)]]), 11);
  assert.deepEqual(pageToBlocks([], 11), []);
});

test("pdf to word: produces a real .docx (zip with word/document.xml)", async () => {
  const blob = await blocksToDocx(
    [
      [
        { kind: "heading1", text: "Title" },
        { kind: "paragraph", text: "Body text with ñ and €." },
        { kind: "bullet", text: "Point" },
      ],
      [{ kind: "paragraph", text: "Second page" }],
    ],
    "Test",
  );
  const bytes = new Uint8Array(await blob.arrayBuffer());
  assert.equal(String.fromCharCode(bytes[0], bytes[1]), "PK");
  const text = Buffer.from(bytes).toString("latin1");
  assert.ok(text.includes("word/document.xml"));
});

// ---------- Video arguments ----------
test("video: compress and trim command lines", () => {
  assert.equal(effectiveHeight(720, 1080), 720);
  assert.equal(effectiveHeight(720, 480), null);
  assert.equal(effectiveHeight(null, 1080), null);
  const a = compressArgs("in.mp4", "out.mp4", { quality: "balanced", height: 720, sourceHeight: 1080, removeAudio: false });
  assert.deepEqual(a.slice(0, 4), ["-i", "in.mp4", "-vf", "scale=-2:720"]);
  assert.ok(a.includes("28") && a.includes("libx264") && a.includes("aac") && a[a.length - 1] === "out.mp4");
  const b = compressArgs("in.mov", "out.mp4", { quality: "small", height: null, sourceHeight: 1080, removeAudio: true });
  assert.ok(!b.includes("-vf") && b.includes("-an") && !b.includes("aac"));
  const fast = trimArgs("in.mp4", "out.mp4", 1.5, 4, "fast");
  assert.deepEqual(fast.slice(0, 6), ["-ss", "1.5", "-i", "in.mp4", "-t", "2.5"]);
  assert.ok(fast.includes("copy"));
  const exact = trimArgs("in.mp4", "out.mp4", 0, 10, "exact");
  assert.ok(exact.includes("libx264") && !exact.includes("copy"));
  assert.equal(trimOutputExt("clip.MOV", "fast"), "mov");
  assert.equal(trimOutputExt("clip.avi", "fast"), "mp4");
  assert.equal(trimOutputExt("clip.webm", "exact"), "mp4");
});

// ---------- Matte, watermark, collage, timer ----------
import { applyMask, flattenOn, maskFromImageData, refineMask } from "@/lib/matte";
import { canvasSize, coverCrop, gridCells } from "@/lib/collage";
import { fontSizeFor, placeBox, tileCenters } from "@/lib/watermark";
import { formatClock, fromMillis, remaining, toMillis } from "@/lib/timer";

test("matte: refine, apply and flatten", () => {
  const d = new Uint8ClampedArray([0, 0, 0, 10, 0, 0, 0, 128, 0, 0, 0, 250]);
  refineMask(d, 0.3, 0.7);
  assert.equal(d[3], 0);
  assert.ok(d[7] > 100 && d[7] < 160);
  assert.equal(d[11], 255);
  const photo = new Uint8ClampedArray([200, 100, 50, 255, 200, 100, 50, 255]);
  applyMask(photo, new Uint8ClampedArray([0, 0, 0, 255, 0, 0, 0, 0]));
  assert.deepEqual([photo[3], photo[7]], [255, 0]);
  flattenOn(photo, 255, 255, 255);
  assert.deepEqual(Array.from(photo.slice(4, 8)), [255, 255, 255, 255]);
  assert.deepEqual(Array.from(photo.slice(0, 4)), [200, 100, 50, 255]);
  const m = maskFromImageData(new Uint8ClampedArray([77, 0, 0, 255, 200, 0, 0, 255]));
  assert.deepEqual([m[3], m[7]], [77, 200], "flat alpha: the red channel carries the mask");
});

test("watermark: positions, tiling and font size", () => {
  assert.deepEqual(placeBox("tl", 1000, 500, 100, 50, 10), { x: 10, y: 10 });
  assert.deepEqual(placeBox("mc", 1000, 500, 100, 50, 10), { x: 450, y: 225 });
  assert.deepEqual(placeBox("br", 1000, 500, 100, 50, 10), { x: 890, y: 440 });
  const t = tileCenters(400, 300, 100, 40, 20, 20);
  assert.ok(t.length > 20);
  assert.ok(t.some((p) => p.x < 0) && t.some((p) => p.x > 400), "tiles reach beyond the edges so a turned pattern still covers the image");
  assert.equal(fontSizeFor(2000, 1000, 5), 50);
  assert.equal(fontSizeFor(100, 100, 1), 8);
});

test("collage: grid cells and cover crop", () => {
  const cells = gridCells(2, 2, 1000, 1000, 20, 40);
  assert.equal(cells.length, 4);
  assert.ok(Math.abs(cells[0].w - 450) < 1e-9 && cells[0].x === 40 && cells[1].x === 510);
  assert.ok(Math.abs(cells[3].x + cells[3].w - 960) < 1e-9);
  const c = coverCrop(4000, 3000, 500, 500);
  assert.ok(Math.abs(c.w - 3000) < 1e-9 && c.h === 3000 && Math.abs(c.x - 500) < 1e-9 && c.y === 0);
  assert.deepEqual(canvasSize(4, 5, 1080), { width: 1080, height: 1350 });
});

test("timer: clock text, field parsing and remaining time", () => {
  assert.equal(formatClock(65_000), "01:05");
  assert.equal(formatClock(3_725_000), "01:02:05");
  assert.equal(formatClock(1_234, true), "00:01.23");
  assert.equal(formatClock(-5), "00:00");
  assert.equal(toMillis("0", "5", "30"), 330_000);
  assert.equal(toMillis("", "", "10"), 10_000);
  assert.equal(toMillis("0", "0", "0"), null);
  assert.equal(toMillis("1.5", "0", "0"), null);
  assert.equal(toMillis("0", "-1", "0"), null);
  assert.deepEqual(fromMillis(330_000), { h: "0", m: "5", s: "30" });
  assert.equal(remaining(1000, 400), 600);
  assert.equal(remaining(1000, 2000), 0);
});
