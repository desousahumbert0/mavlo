// Copies the pdf.js files from node_modules into public/vendor/pdfjs so the PDF tools load them from
// this site (same origin, no third-party request, never part of the main JavaScript bundle).
// Runs after `npm install`, before `npm run dev`, and (in strict mode) before `npm run build`.
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const strict = process.argv.includes("--strict");
const pkg = join(root, "node_modules", "pdfjs-dist");
const out = join(root, "public", "vendor", "pdfjs");

if (!existsSync(pkg)) {
  const msg = "pdfjs-dist is not installed. PDF to JPG and the PDF Compressor's “Smaller file” method need it. Run: npm install";
  if (strict) {
    console.error(msg);
    process.exit(1);
  }
  console.warn(msg);
  process.exit(0);
}

// The legacy build also runs on older browsers.
const legacy = join(pkg, "legacy", "build");
const src = existsSync(legacy) ? legacy : join(pkg, "build");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ["pdf.min.mjs", "pdf.worker.min.mjs"]) {
  if (!existsSync(join(src, f))) {
    console.error(`Missing ${f} in ${src}. The installed pdfjs-dist version is not the expected one.`);
    process.exit(strict ? 1 : 0);
  }
  cpSync(join(src, f), join(out, f));
}
for (const d of ["cmaps", "standard_fonts"]) if (existsSync(join(pkg, d))) cpSync(join(pkg, d), join(out, d), { recursive: true });
console.log("pdf.js copied to public/vendor/pdfjs");
