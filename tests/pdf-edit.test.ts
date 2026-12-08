import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import test from "node:test";
import { PDFDocument, StandardFonts, degrees } from "pdf-lib";
import { buildEditedPdf, displaySize, listFormFields, normalizeRotation, unsupportedChars, viewToUser, type Annotation } from "@/lib/pdf-edit";
import { checkPdf } from "@/lib/pdf-tools";

const PNG = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64"));
let n = 0;
const id = () => `a${n++}`;

async function sample(): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const sizes: [number, number][] = [[600, 800], [500, 300], [400, 400], [300, 500]];
  sizes.forEach(([w, h], i) => {
    const p = doc.addPage([w, h]);
    p.drawText(`BASE${i + 1}`, { x: 20, y: h - 40, size: 20, font });
  });
  doc.getPage(2).setRotation(degrees(90));
  return doc.save();
}

function text(bytes: Uint8Array, page: number, layout = false): string {
  const dir = mkdtempSync(`${tmpdir()}/pe-`);
  writeFileSync(`${dir}/t.pdf`, bytes);
  try {
    return execFileSync("pdftotext", [...(layout ? ["-layout"] : []), "-f", String(page), "-l", String(page), `${dir}/t.pdf`, "-"], { encoding: "utf8" });
  } catch {
    return "";
  }
}
const haveTools = (() => { try { execFileSync("pdftotext", ["-v"], { stdio: "pipe" }); return true; } catch { return false; } })();

test("view-space conversion is the inverse of what each rotation displays", () => {
  const box = { x: 10, y: 20, width: 400, height: 300 };
  assert.deepEqual(viewToUser(box, 0, 0, 0), [10, 320]);
  assert.deepEqual(viewToUser(box, 0, 400, 300), [410, 20]);
  assert.deepEqual(viewToUser(box, 90, 0, 0), [10, 20]);
  assert.deepEqual(viewToUser(box, 90, 300, 400), [410, 320]);
  assert.deepEqual(viewToUser(box, 180, 0, 0), [410, 20]);
  assert.deepEqual(viewToUser(box, 270, 0, 0), [410, 320]);
  assert.deepEqual(viewToUser(box, 270, 300, 400), [10, 20]);
  assert.deepEqual(displaySize(box, 90), { width: 300, height: 400 });
  assert.deepEqual(displaySize(box, 180), { width: 400, height: 300 });
  assert.equal(normalizeRotation(-90), 270);
  assert.equal(normalizeRotation(450), 90);
});

test("unsupported characters are reported, accents and € are fine", () => {
  assert.deepEqual(unsupportedChars("Hello, café ñ € “quotes” – ok\nline"), []);
  assert.deepEqual(unsupportedChars("日本 😀 Ω").sort(), ["日", "本", "😀", "Ω"].sort());
});

test("annotations land where they were placed on the displayed page", async () => {
  const src = await sample();
  const annotations: Annotation[] = [
    { id: id(), kind: "text", page: 0, u: 100, v: 200, text: "HELLO ADDED", size: 24, color: "#ff0000" },
    { id: id(), kind: "highlight", page: 0, u: 50, v: 300, w: 200, h: 30, color: "#ffff00" },
    { id: id(), kind: "cover", page: 1, u: 10, v: 10, w: 100, h: 50, color: "#ffffff" },
    { id: id(), kind: "image", page: 1, u: 200, v: 100, w: 60, h: 40, mime: "image/png", bytes: PNG },
    { id: id(), kind: "text", page: 2, u: 50, v: 50, text: "ON ROTATED PAGE", size: 18, color: "#000000" },
  ];
  const out = await buildEditedPdf(src, { pages: [0, 1, 2, 3].map((s) => ({ source: s, rotate: 0 })), annotations, fields: [] });
  assert.deepEqual(await checkPdf(out), { valid: true, pages: 4 });
  if (!haveTools) return;
  const dir = mkdtempSync(`${tmpdir()}/bbox-`);
  writeFileSync(`${dir}/o.pdf`, out);
  const bbox = (page: number) => execFileSync("pdftotext", ["-bbox", "-f", String(page), "-l", String(page), `${dir}/o.pdf`, "-"], { encoding: "utf8" });
  const word = (html: string, w: string) => {
    const m = new RegExp(`xMin="([\\d.]+)" yMin="([\\d.]+)" xMax="([\\d.]+)" yMax="([\\d.]+)">${w}<`).exec(html);
    assert.ok(m, `word ${w} not found`);
    return m.slice(1, 5).map(Number);
  };
  // page 1 (unrotated, 600x800): text top-left should be near (100,200) in displayed coordinates
  const [x0, y0, x1, y1] = word(bbox(1), "HELLO");
  assert.ok(Math.abs(x0 - 100) < 3, `x ${x0}`);
  assert.ok(y0 > 195 && y0 < 215 && y1 < 235, `y ${y0}-${y1}`);
  assert.ok(x1 > x0 && y1 - y0 > 15);
  // page 3 is /Rotate 90 (400x400 displayed 400x400): text must still read horizontally, top-left near (50,50)
  const [rx0, ry0] = word(bbox(3), "ON");
  const [wx0, wy0, wx1, wy1] = word(bbox(3), "ROTATED");
  assert.ok(Math.abs(rx0 - 50) < 3, `rotated x ${rx0}`);
  assert.ok(ry0 > 45 && ry0 < 70, `rotated y ${ry0}`);
  assert.ok(wx1 - wx0 > wy1 - wy0 && Math.abs(wy0 - ry0) < 2, "text should be wider than tall and on one line (horizontal on screen)");
  // render page 1 and check the yellow highlight and red text exist at the placed spots
  execFileSync("pdftoppm", ["-r", "72", "-f", "1", "-l", "1", "-png", `${dir}/o.pdf`, `${dir}/p`]);
  const py = `
import sys, glob
from PIL import Image
im = Image.open(glob.glob(sys.argv[1] + "/p-*.png")[0]).convert("RGB")
print(im.size, im.getpixel((60, 310)), im.getpixel((240, 320)), im.getpixel((300, 600)))
`;
  const res = execFileSync("python3", ["-c", py, dir], { encoding: "utf8" }).trim();
  assert.match(res, /^\(600, 800\) \(255, 2[0-9]{2}, 1[0-9]{2}\) \(255, 2[0-9]{2}, 1[0-9]{2}\) \(255, 255, 255\)$/, res);
});

test("rotation, deletion and reordering keep a valid document with the right pages", async () => {
  const src = await sample();
  const out = await buildEditedPdf(src, { pages: [{ source: 3, rotate: 0 }, { source: 0, rotate: 90 }, { source: 1, rotate: 180 }], annotations: [], fields: [] });
  assert.deepEqual(await checkPdf(out), { valid: true, pages: 3 });
  const doc = await PDFDocument.load(out);
  assert.deepEqual(doc.getPages().map((p) => [Math.round(p.getWidth()), p.getRotation().angle]), [[300, 0], [600, 90], [500, 180]]);
  if (haveTools) {
    assert.match(text(out, 1), /BASE4/);
    assert.match(text(out, 2), /BASE1/);
    assert.match(text(out, 3), /BASE2/);
  }
  await assert.rejects(() => buildEditedPdf(src, { pages: [], annotations: [], fields: [] }));
  const noop = await buildEditedPdf(src, { pages: [0, 1, 2, 3].map((s) => ({ source: s, rotate: 0 })), annotations: [], fields: [] });
  assert.equal((await checkPdf(noop)).pages, 4);
});

async function formPdf(): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const form = doc.getForm();
  for (let i = 0; i < 2; i++) doc.addPage([400, 400]);
  const name = form.createTextField("full_name");
  name.addToPage(doc.getPage(0), { x: 50, y: 300, width: 200, height: 24 });
  const agree = form.createCheckBox("agree");
  agree.addToPage(doc.getPage(0), { x: 50, y: 250, width: 20, height: 20 });
  const country = form.createDropdown("country");
  country.addOptions(["Spain", "France", "Italy"]);
  country.addToPage(doc.getPage(1), { x: 50, y: 300, width: 150, height: 24 });
  return doc.save();
}

test("form fields are listed, filled and kept after page changes", async () => {
  const src = await formPdf();
  const fields = await listFormFields(src);
  assert.deepEqual(fields.map((f) => [f.name, f.type]), [["full_name", "text"], ["agree", "checkbox"], ["country", "dropdown"]]);
  assert.deepEqual(fields[2].options, ["Spain", "France", "Italy"]);
  const values = [{ name: "full_name", value: "Ana Pérez" }, { name: "agree", value: true }, { name: "country", value: "France" }];
  const pages = [{ source: 1, rotate: 0 }, { source: 0, rotate: 0 }];
  const filled = await buildEditedPdf(src, { pages, annotations: [], fields: values });
  const back = await listFormFields(filled);
  assert.deepEqual(back.map((f) => f.value), ["Ana Pérez", true, "France"]);
  assert.equal((await checkPdf(filled)).pages, 2);
  if (haveTools) assert.match(text(filled, 2), /Ana Pérez/);
  assert.deepEqual(await listFormFields(await sample()), []);
});

test("garbage input is rejected", async () => {
  await assert.rejects(() => buildEditedPdf(new Uint8Array([1, 2, 3]), { pages: [{ source: 0, rotate: 0 }], annotations: [], fields: [] }));
});
