import type { ToolEs } from "./types";
import { es as ageCalculator } from "./age-calculator";
import { es as dateCalculator } from "./date-calculator";
import { es as percentageCalculator } from "./percentage-calculator";
import { es as wordCounter } from "./word-counter";
import { es as lengthConverter } from "./length-converter";
import { es as weightConverter } from "./weight-converter";
import { es as imageCompressor } from "./image-compressor";
import { es as heicToJpg } from "./heic-to-jpg";
import { es as passwordGenerator } from "./password-generator";
import { es as caseConverter } from "./case-converter";
import { es as imageResizer } from "./image-resizer";
import { es as aspectRatioCalculator } from "./aspect-ratio-calculator";
import { es as qrCodeGenerator } from "./qr-code-generator";
import { es as mergePdf } from "./merge-pdf";
import { es as jpgToPdf } from "./jpg-to-pdf";
import { es as mp4ToMp3 } from "./mp4-to-mp3";
import { es as pdfCompressor } from "./pdf-compressor";
import { es as splitPdf } from "./split-pdf";
import { es as pdfToJpg } from "./pdf-to-jpg";
import { es as imageConverter } from "./image-converter";
import { es as qrCodeScanner } from "./qr-code-scanner";
import { es as imageToText } from "./image-to-text";
import { es as videoToGif } from "./video-to-gif";
import { es as audioTrimmer } from "./audio-trimmer";
import { es as jsonFormatter } from "./json-formatter";
import { es as base64EncoderDecoder } from "./base64-encoder-decoder";
import { es as bmiCalculator } from "./bmi-calculator";
import { es as loanCalculator } from "./loan-calculator";
import { es as shoeClothingSizeConverter } from "./shoe-clothing-size-converter";
import { es as cropImage } from "./crop-image";
import { es as imagesToGif } from "./images-to-gif";
import { es as signPdf } from "./sign-pdf";
import { es as pdfToWord } from "./pdf-to-word";
import { es as compressVideo } from "./compress-video";
import { es as trimVideo } from "./trim-video";
import { es as removeImageBackground } from "./remove-image-background";
import { es as addWatermark } from "./add-watermark";
import { es as photoCollage } from "./photo-collage";
import { es as onlineTimer } from "./online-timer";
import { es as romanNumeralConverter } from "./roman-numeral-converter";
import { es as pdfToPng } from "./pdf-to-png";
import { es as jpgToPng } from "./jpg-to-png";
import { es as pngToJpg } from "./png-to-jpg";
import { es as webpToJpg } from "./webp-to-jpg";
import { es as svgToPng } from "./svg-to-png";
import { es as rotatePdf } from "./rotate-pdf";
import { es as barcodeGenerator } from "./barcode-generator";
import { es as temperatureConverter } from "./temperature-converter";

/** Spanish pages for the tools that do not carry their own Spanish text (the two editors do). Keyed by tool id. */
export const spanishTools: Record<string, ToolEs> = {
  "age-calculator": ageCalculator,
  "date-calculator": dateCalculator,
  "percentage-calculator": percentageCalculator,
  "word-counter": wordCounter,
  "length-converter": lengthConverter,
  "weight-converter": weightConverter,
  "image-compressor": imageCompressor,
  "heic-to-jpg": heicToJpg,
  "password-generator": passwordGenerator,
  "case-converter": caseConverter,
  "image-resizer": imageResizer,
  "aspect-ratio-calculator": aspectRatioCalculator,
  "qr-code-generator": qrCodeGenerator,
  "merge-pdf": mergePdf,
  "jpg-to-pdf": jpgToPdf,
  "mp4-to-mp3": mp4ToMp3,
  "pdf-compressor": pdfCompressor,
  "split-pdf": splitPdf,
  "pdf-to-jpg": pdfToJpg,
  "image-converter": imageConverter,
  "qr-code-scanner": qrCodeScanner,
  "image-to-text": imageToText,
  "video-to-gif": videoToGif,
  "audio-trimmer": audioTrimmer,
  "json-formatter": jsonFormatter,
  "base64-encoder-decoder": base64EncoderDecoder,
  "bmi-calculator": bmiCalculator,
  "loan-calculator": loanCalculator,
  "shoe-clothing-size-converter": shoeClothingSizeConverter,
  "crop-image": cropImage,
  "images-to-gif": imagesToGif,
  "sign-pdf": signPdf,
  "pdf-to-word": pdfToWord,
  "compress-video": compressVideo,
  "trim-video": trimVideo,
  "remove-image-background": removeImageBackground,
  "add-watermark": addWatermark,
  "photo-collage": photoCollage,
  "online-timer": onlineTimer,
  "roman-numeral-converter": romanNumeralConverter,
  "webp-to-jpg": webpToJpg,
  "png-to-jpg": pngToJpg,
  "jpg-to-png": jpgToPng,
  "pdf-to-png": pdfToPng,
  "svg-to-png": svgToPng,
  "rotate-pdf": rotatePdf,
  "barcode-generator": barcodeGenerator,
  "temperature-converter": temperatureConverter,
};
