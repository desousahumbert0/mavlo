/** Validation helpers for the barcode generator. Rendering itself is done by JsBarcode. */

export type BarcodeFormat = "CODE128" | "EAN13" | "CODE39" | "UPC";

/** Check digit for a 12-digit EAN-13 body (weights 1,3,1,3… from the left). */
export function ean13CheckDigit(first12: string): number {
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(first12[i]) * (i % 2 === 0 ? 1 : 3);
  return (10 - (sum % 10)) % 10;
}

/** Check digit for an 11-digit UPC-A body (weights 3,1,3,1… from the left). */
export function upcCheckDigit(first11: string): number {
  let sum = 0;
  for (let i = 0; i < 11; i++) sum += Number(first11[i]) * (i % 2 === 0 ? 3 : 1);
  return (10 - (sum % 10)) % 10;
}

export type BarcodeCheck = { ok: true; value: string } | { ok: false; error: string };

/**
 * Validates user input for a format and returns the value to encode.
 * EAN-13 accepts 12 digits (the check digit is added) or a full valid 13.
 * UPC accepts 11 digits (check digit added) or a full valid 12.
 */
export function checkBarcodeValue(format: BarcodeFormat, raw: string): BarcodeCheck {
  const value = raw.trim();
  if (value === "") return { ok: false, error: "Enter the text or number to encode." };
  switch (format) {
    case "CODE128": {
      if (/[^\x20-\x7e]/.test(value)) return { ok: false, error: "Code 128 here accepts plain ASCII characters (letters, numbers and symbols)." };
      return { ok: true, value };
    }
    case "CODE39": {
      if (!/^[0-9A-Z .$/+%-]+$/.test(value.toUpperCase())) return { ok: false, error: "Code 39 accepts only capital letters, numbers and the symbols - . $ / + % and space." };
      return { ok: true, value: value.toUpperCase() };
    }
    case "EAN13": {
      if (!/^\d+$/.test(value)) return { ok: false, error: "EAN-13 is made of digits only." };
      if (value.length === 12) return { ok: true, value: value + ean13CheckDigit(value) };
      if (value.length === 13) {
        return Number(value[12]) === ean13CheckDigit(value.slice(0, 12))
          ? { ok: true, value }
          : { ok: false, error: "The last digit is not the right EAN-13 check digit for the first twelve." };
      }
      return { ok: false, error: "EAN-13 needs 12 digits (the check digit is added for you) or a complete 13-digit code." };
    }
    case "UPC": {
      if (!/^\d+$/.test(value)) return { ok: false, error: "UPC is made of digits only." };
      if (value.length === 11) return { ok: true, value: value + upcCheckDigit(value) };
      if (value.length === 12) {
        return Number(value[11]) === upcCheckDigit(value.slice(0, 11))
          ? { ok: true, value }
          : { ok: false, error: "The last digit is not the right UPC check digit for the first eleven." };
      }
      return { ok: false, error: "UPC needs 11 digits (the check digit is added for you) or a complete 12-digit code." };
    }
  }
}
