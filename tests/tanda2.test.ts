import assert from "node:assert/strict";
import test from "node:test";
import { PDFDocument, degrees } from "pdf-lib";
import { checkBarcodeValue, ean13CheckDigit, upcCheckDigit } from "@/lib/barcode";
import { pageRotationsOf, rotatePdfPages } from "@/lib/pdf-tools";
import { svgIntrinsicSize } from "@/lib/svg-size";
import { belowAbsoluteZero, convertTemperature } from "@/lib/temperature";

test("temperature conversions are exact at the reference points", () => {
  assert.equal(convertTemperature(100, "c", "f"), 212);
  assert.equal(convertTemperature(0, "c", "f"), 32);
  assert.equal(convertTemperature(32, "f", "c"), 0);
  assert.equal(convertTemperature(-40, "c", "f"), -40);
  assert.equal(convertTemperature(0, "c", "k"), 273.15);
  assert.equal(convertTemperature(273.15, "k", "c"), 0);
  assert.ok(Math.abs(convertTemperature(98.6, "f", "c") - 37) < 1e-9);
  assert.ok(belowAbsoluteZero(-300, "c"));
  assert.ok(belowAbsoluteZero(-1, "k"));
  assert.ok(!belowAbsoluteZero(0, "k"));
  assert.ok(!belowAbsoluteZero(-273.15, "c"));
});

test("barcode check digits follow the GS1 weighted sums", () => {
  // 841234567890: weighted sum 105 -> check digit 5. 01234567890 (UPC): weighted sum 85 -> 5.
  assert.equal(ean13CheckDigit("841234567890"), 5);
  assert.equal(upcCheckDigit("01234567890"), 5);
  assert.deepEqual(checkBarcodeValue("EAN13", "841234567890"), { ok: true, value: "8412345678905" });
  assert.deepEqual(checkBarcodeValue("EAN13", "8412345678905"), { ok: true, value: "8412345678905" });
  assert.equal(checkBarcodeValue("EAN13", "8412345678901").ok, false);
  assert.equal(checkBarcodeValue("EAN13", "12345").ok, false);
  assert.deepEqual(checkBarcodeValue("UPC", "01234567890"), { ok: true, value: "012345678905" });
  assert.equal(checkBarcodeValue("UPC", "012345678906").ok, false);
  assert.deepEqual(checkBarcodeValue("CODE39", "abc-123"), { ok: true, value: "ABC-123" });
  assert.equal(checkBarcodeValue("CODE39", "lower_case!").ok, false);
  assert.equal(checkBarcodeValue("CODE128", "Any text 123!").ok, true);
  assert.equal(checkBarcodeValue("CODE128", "").ok, false);
});

test("rotatePdfPages adds turns on top of the stored rotation", async () => {
  const doc = await PDFDocument.create();
  doc.addPage([300, 400]);
  const p2 = doc.addPage([300, 400]);
  p2.setRotation(degrees(90));
  doc.addPage([400, 300]);
  const bytes = await doc.save();
  assert.deepEqual(await pageRotationsOf(bytes), [0, 90, 0]);
  const out = await rotatePdfPages(bytes, [90, 90, 270]);
  assert.deepEqual(await pageRotationsOf(out), [90, 180, 270]);
  const same = await rotatePdfPages(bytes, [0, 0, 0]);
  assert.deepEqual(await pageRotationsOf(same), [0, 90, 0]);
});

test("svg intrinsic size comes from attributes or the viewBox", () => {
  assert.deepEqual(svgIntrinsicSize('<svg width="200" height="100" xmlns="http://www.w3.org/2000/svg"></svg>'), { width: 200, height: 100 });
  assert.deepEqual(svgIntrinsicSize('<svg viewBox="0 0 24 24"></svg>'), { width: 24, height: 24 });
  assert.deepEqual(svgIntrinsicSize('<svg width="48" viewBox="0 0 24 12"></svg>'), { width: 48, height: 24 });
  assert.deepEqual(svgIntrinsicSize('<svg width="1in" height="25.4mm"></svg>'), { width: 96, height: 96 });
  assert.equal(svgIntrinsicSize('<svg width="100%" height="100%"></svg>'), null);
  assert.equal(svgIntrinsicSize("<p>not an svg</p>"), null);
});
