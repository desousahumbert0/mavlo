/** Image format conversion helpers. The pure parts are tested; canvas parts run in the browser. */
import { extensionFor, type OutputMime } from "./image";

export const FORMATS: { mime: OutputMime; label: string }[] = [
  { mime: "image/jpeg", label: "JPG" },
  { mime: "image/png", label: "PNG" },
  { mime: "image/webp", label: "WebP" },
];

export const formatLabel = (mime: string): string => FORMATS.find((f) => f.mime === mime)?.label ?? mime;

/** Plain-language notes about what a conversion will change. */
export function conversionNotes(from: string, to: OutputMime, hasAlpha: boolean | null): string[] {
  const notes: string[] = [];
  const canHaveAlpha = from === "image/png" || from === "image/webp";
  if (to === "image/jpeg" && canHaveAlpha) {
    if (hasAlpha === true) notes.push("This image has transparent areas. JPG cannot store transparency, so they will be filled with white.");
    else if (hasAlpha === null) notes.push("If this image has transparent areas, JPG will fill them with white because it cannot store transparency.");
  }
  if (to === "image/jpeg" && from !== "image/jpeg") notes.push("JPG is a lossy format: some fine detail is discarded to make the file smaller.");
  if (to === "image/webp" && from !== "image/webp") notes.push("WebP can be lossy: some fine detail may be discarded depending on the quality setting.");
  if (from !== "image/png" && to === "image/png") notes.push("PNG is lossless and keeps what the image has now, but it cannot restore detail already lost, and the file is often larger.");
  if (from === to) notes.push("The source and target formats are the same. The image will be re-encoded, which can change its size and, for lossy formats, its quality.");
  return notes;
}

export const outputName = (name: string, mime: OutputMime): string => `${name.replace(/\.[^./\\]+$/, "") || "image"}.${extensionFor(mime)}`;

/** True when at least one pixel is not fully opaque. Scans row by row to keep memory low. */
export function hasTransparency(bitmap: ImageBitmap): boolean {
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return false;
  for (let y = 0; y < bitmap.height; y++) {
    ctx.clearRect(0, 0, bitmap.width, 1);
    ctx.drawImage(bitmap, 0, y, bitmap.width, 1, 0, 0, bitmap.width, 1);
    const data = ctx.getImageData(0, 0, bitmap.width, 1).data;
    for (let i = 3; i < data.length; i += 4) if (data[i] < 255) return true;
  }
  return false;
}

/** Decodes, optionally flattens onto white, and encodes in the requested format. */
export async function convertImage(file: Blob, mime: OutputMime, quality: number): Promise<{ blob: Blob; width: number; height: number; hadTransparency: boolean }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const hadTransparency = file.type === "image/jpeg" ? false : hasTransparency(bitmap);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not create a drawing surface for this image.");
  if (mime === "image/jpeg") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(bitmap, 0, 0);
  const { width, height } = bitmap;
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mime, quality));
  canvas.width = 0;
  canvas.height = 0;
  if (!blob || blob.type !== mime) throw new Error(`Your browser cannot save images as ${formatLabel(mime)}. Try another format.`);
  return { blob, width, height, hadTransparency };
}
