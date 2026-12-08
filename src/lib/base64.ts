/** Base64 for text (UTF-8) and raw bytes, with forgiving decoding and clear errors. */
export function bytesToBase64(bytes: Uint8Array, opts: { urlSafe?: boolean; padding?: boolean } = {}): string {
  const { urlSafe = false, padding = true } = opts;
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  let out = btoa(binary);
  if (urlSafe) out = out.replace(/\+/g, "-").replace(/\//g, "_");
  if (!padding) out = out.replace(/=+$/, "");
  return out;
}

export const encodeText = (text: string, opts: { urlSafe?: boolean; padding?: boolean } = {}): string => bytesToBase64(new TextEncoder().encode(text), opts);

export type BytesResult = { ok: true; bytes: Uint8Array; mime?: string } | { ok: false; error: string };

/** Accepts standard and URL-safe alphabets, ignores whitespace, optional padding and data: URL prefixes. */
export function base64ToBytes(input: string): BytesResult {
  let s = input.trim();
  let mime: string | undefined;
  const data = /^data:([^;,]*)(?:;[^,]*)?;base64,/i.exec(s);
  if (data) {
    mime = data[1] || undefined;
    s = s.slice(data[0].length);
  }
  s = s.replace(/\s+/g, "");
  if (s === "") return { ok: false, error: "There is nothing to decode yet." };
  const bad = /[^A-Za-z0-9+/\-_=]/.exec(s);
  if (bad) return { ok: false, error: `“${bad[0]}” at position ${bad.index + 1} is not a Base64 character. Base64 uses letters, numbers, + and / (or - and _ in the URL-safe form).` };
  const core = s.replace(/=+$/, "");
  if (core.includes("=")) return { ok: false, error: "The = padding sign may only appear at the end." };
  if (s.length - core.length > 2) return { ok: false, error: "There are too many = padding signs at the end." };
  if (/[+/]/.test(core) && /[-_]/.test(core)) return { ok: false, error: "This mixes the standard (+ /) and URL-safe (- _) alphabets." };
  if (core.length % 4 === 1) return { ok: false, error: "The length is not valid for Base64. Part of the text may be missing." };
  const std = core.replace(/-/g, "+").replace(/_/g, "/");
  const padded = std + "=".repeat((4 - (std.length % 4)) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return { ok: true, bytes, mime };
  } catch {
    return { ok: false, error: "This text is not valid Base64." };
  }
}

export type TextResult = { ok: true; text: string } | { ok: false };

/** Decodes UTF-8 strictly: returns ok:false when the bytes are not valid text. */
export function bytesToUtf8(bytes: Uint8Array): TextResult {
  try {
    return { ok: true, text: new TextDecoder("utf-8", { fatal: true }).decode(bytes) };
  } catch {
    return { ok: false };
  }
}
