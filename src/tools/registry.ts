/**
 * Tool registry. To add a tool: create a folder in src/tools/<slug>/ exporting a
 * `tool: ToolModule` (see README) and add it to the array below. Nothing else
 * needs to change: pages, sitemap, search, categories and related links are
 * generated from this list.
 */
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import type { CategoryId } from "@/config/categories";
import type { ToolModule, ToolTexts, ToolContent } from "./types";

import { tool as ageCalculator } from "./age-calculator";
import { tool as dateCalculator } from "./date-calculator";
import { tool as percentageCalculator } from "./percentage-calculator";
import { tool as wordCounter } from "./word-counter";
import { tool as lengthConverter } from "./length-converter";
import { tool as weightConverter } from "./weight-converter";
import { tool as imageCompressor } from "./image-compressor";
import { tool as heicToJpg } from "./heic-to-jpg";
import { tool as qrCodeGenerator } from "./qr-code-generator";
import { tool as mergePdf } from "./merge-pdf";
import { tool as jpgToPdf } from "./jpg-to-pdf";
import { tool as passwordGenerator } from "./password-generator";
import { tool as caseConverter } from "./case-converter";
import { tool as imageResizer } from "./image-resizer";
import { tool as aspectRatioCalculator } from "./aspect-ratio-calculator";
import { tool as mp4ToMp3 } from "./mp4-to-mp3";
import { tool as pdfCompressor } from "./pdf-compressor";
import { tool as splitPdf } from "./split-pdf";
import { tool as pdfToJpg } from "./pdf-to-jpg";
import { tool as imageConverter } from "./image-converter";
import { tool as qrCodeScanner } from "./qr-code-scanner";
import { tool as imageToText } from "./image-to-text";
import { tool as videoToGif } from "./video-to-gif";
import { tool as audioTrimmer } from "./audio-trimmer";
import { tool as jsonFormatter } from "./json-formatter";
import { tool as base64EncoderDecoder } from "./base64-encoder-decoder";
import { tool as pdfEditor } from "./pdf-editor";
import { tool as docxEditor } from "./docx-editor";
import { tool as bmiCalculator } from "./bmi-calculator";
import { tool as loanCalculator } from "./loan-calculator";
import { tool as shoeClothingSizeConverter } from "./shoe-clothing-size-converter";
import { tool as cropImage } from "./crop-image";
import { tool as imagesToGif } from "./images-to-gif";
import { tool as signPdf } from "./sign-pdf";
import { tool as pdfToWord } from "./pdf-to-word";
import { tool as compressVideo } from "./compress-video";
import { tool as trimVideo } from "./trim-video";
import { tool as removeImageBackground } from "./remove-image-background";
import { tool as addWatermark } from "./add-watermark";
import { tool as photoCollage } from "./photo-collage";
import { tool as onlineTimer } from "./online-timer";
import { tool as romanNumeralConverter } from "./roman-numeral-converter";
import { tool as webpToJpg } from "./webp-to-jpg";
import { tool as pngToJpg } from "./png-to-jpg";
import { tool as jpgToPng } from "./jpg-to-png";
import { tool as pdfToPng } from "./pdf-to-png";
import { tool as svgToPng } from "./svg-to-png";
import { tool as rotatePdf } from "./rotate-pdf";
import { tool as barcodeGenerator } from "./barcode-generator";
import { tool as temperatureConverter } from "./temperature-converter";
import { spanishTools } from "./es";

const baseTools: ToolModule[] = [
  ageCalculator,
  dateCalculator,
  percentageCalculator,
  wordCounter,
  lengthConverter,
  weightConverter,
  imageCompressor,
  heicToJpg,
  qrCodeGenerator,
  mergePdf,
  jpgToPdf,
  passwordGenerator,
  caseConverter,
  imageResizer,
  aspectRatioCalculator,
  mp4ToMp3,
  pdfCompressor,
  splitPdf,
  pdfToJpg,
  imageConverter,
  qrCodeScanner,
  imageToText,
  videoToGif,
  audioTrimmer,
  jsonFormatter,
  base64EncoderDecoder,
  pdfEditor,
  docxEditor,
  bmiCalculator,
  loanCalculator,
  shoeClothingSizeConverter,
  cropImage,
  imagesToGif,
  signPdf,
  pdfToWord,
  compressVideo,
  trimVideo,
  removeImageBackground,
  addWatermark,
  photoCollage,
  onlineTimer,
  romanNumeralConverter,
  webpToJpg,
  pngToJpg,
  jpgToPng,
  pdfToPng,
  svgToPng,
  rotatePdf,
  barcodeGenerator,
  temperatureConverter,
];

/** Adds the Spanish page of every tool that does not carry its own (the two editors are already bilingual). */
function withSpanish(tool: ToolModule): ToolModule {
  const es = spanishTools[tool.config.id];
  if (!es || tool.config.slugs.es) return tool;
  const c = tool.config;
  return {
    ...tool,
    config: {
      ...c,
      slugs: { ...c.slugs, es: es.slug },
      texts: { ...c.texts, es: es.texts },
      keywords: [...c.keywords, ...es.keywords],
      presetsI18n: es.presets ? { ...c.presetsI18n, es: es.presets } : c.presetsI18n,
    },
    content: { ...tool.content, es: es.content },
  };
}

export const tools: ToolModule[] = baseTools.map(withSpanish);

export function getToolById(id: string): ToolModule | undefined {
  return tools.find((t) => t.config.id === id);
}

/** A tool is published in a locale only when it has a slug, texts and content for it (avoids untranslated duplicates). */
export function isToolAvailable(tool: ToolModule, locale: Locale): boolean {
  const c = tool.config;
  return Boolean(c.slugs[locale] && c.texts[locale] && tool.content[locale]);
}

export function toolsForLocale(locale: Locale): ToolModule[] {
  return tools.filter((t) => isToolAvailable(t, locale));
}

export function toolsInCategory(category: CategoryId, locale: Locale): ToolModule[] {
  return toolsForLocale(locale).filter((t) => t.config.category === category);
}

export function getToolBySlug(locale: Locale, slug: string): ToolModule | undefined {
  return toolsForLocale(locale).find((t) => t.config.slugs[locale] === slug);
}

export function toolSlug(tool: ToolModule, locale: Locale): string {
  return tool.config.slugs[locale] ?? tool.config.slugs.en;
}

export function toolPath(tool: ToolModule, locale: Locale): string {
  return `/${locale}/tools/${toolSlug(tool, locale)}`;
}

export function toolTexts(tool: ToolModule, locale: Locale): ToolTexts {
  return tool.config.texts[locale] ?? tool.config.texts.en;
}

export function toolContent(tool: ToolModule, locale: Locale): ToolContent {
  return tool.content[locale] ?? tool.content.en;
}

/** Locales in which a tool is published, with their paths. Used for hreflang. */
export function toolLanguagePaths(tool: ToolModule): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const l of locales) if (isToolAvailable(tool, l)) out[l] = toolPath(tool, l);
  return out;
}

export function relatedTools(tool: ToolModule, locale: Locale): ToolModule[] {
  return tool.config.related
    .map((id) => getToolById(id))
    .filter((t): t is ToolModule => Boolean(t) && isToolAvailable(t as ToolModule, locale));
}
