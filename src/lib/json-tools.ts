/**
 * Strict JSON parser that keeps the original text of numbers and strings, so formatting
 * never changes a value (JSON.parse would round 12345678901234567890 and 1.10 for example).
 * It also reports where and why the input is invalid in plain language.
 */
export type JsonNode =
  | { t: "object"; entries: { key: string; keyRaw: string; value: JsonNode }[] }
  | { t: "array"; items: JsonNode[] }
  | { t: "string"; raw: string }
  | { t: "number"; raw: string }
  | { t: "literal"; raw: "true" | "false" | "null" };

export type JsonError = { message: string; line: number; column: number; offset: number };
export type JsonParseResult = { ok: true; node: JsonNode; duplicateKeys: string[] } | { ok: false; error: JsonError };

const MAX_DEPTH = 1500;
class JsonSyntaxError extends Error {
  constructor(
    message: string,
    public offset: number,
  ) {
    super(message);
  }
}

const describe = (ch: string | undefined): string => {
  if (ch === undefined) return "the end of the text";
  if (ch === "\n") return "a line break";
  if (ch === "\t") return "a tab";
  return `“${ch}”`;
};

export function parseJson(input: string): JsonParseResult {
  const text = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input;
  const shift = text.length === input.length ? 0 : 1;
  const duplicates = new Set<string>();
  let i = 0;

  const fail = (message: string, at = i): never => {
    throw new JsonSyntaxError(message, at);
  };
  const skipWs = () => {
    while (i < text.length && (text[i] === " " || text[i] === "\t" || text[i] === "\n" || text[i] === "\r")) i++;
  };
  const unexpected = (expected: string): never => {
    const ch = text[i];
    if (ch === undefined) return fail(`The JSON ends too early. ${expected}`);
    if (ch === "'") return fail("Strings and property names need double quotes (\"), not single quotes (').");
    if (ch === "/" && (text[i + 1] === "/" || text[i + 1] === "*")) return fail("Comments are not allowed in JSON.");
    return fail(`Unexpected ${describe(ch)}. ${expected}`);
  };

  function parseString(): { raw: string; value: string } {
    const start = i;
    i++; // opening quote
    for (;;) {
      if (i >= text.length) return fail("This string is never closed. Add the closing double quote.", start);
      const ch = text[i];
      if (ch === '"') {
        i++;
        const raw = text.slice(start, i);
        return { raw, value: JSON.parse(raw) as string };
      }
      if (ch === "\\") {
        const next = text[i + 1];
        if (next === "u") {
          if (!/^[0-9a-fA-F]{4}$/.test(text.slice(i + 2, i + 6))) fail("A \\u escape needs exactly four hexadecimal digits, for example \\u00e9.", i);
          i += 6;
        } else if (next !== undefined && '"\\/bfnrt'.includes(next)) {
          i += 2;
        } else {
          fail(`“\\${next ?? ""}” is not a valid escape. Use \\\\ for a backslash, or one of \\" \\/ \\b \\f \\n \\r \\t \\uXXXX.`, i);
        }
        continue;
      }
      if (ch < " ") fail("Line breaks and other control characters inside a string must be written as escapes such as \\n.", i);
      i++;
    }
  }

  function parseNumber(): string {
    const start = i;
    if (text[i] === "-") i++;
    if (text[i] === "0") {
      i++;
      if (/[0-9]/.test(text[i] ?? "")) fail("Numbers cannot have leading zeros.", start);
    } else if (/[1-9]/.test(text[i] ?? "")) {
      while (/[0-9]/.test(text[i] ?? "")) i++;
    } else {
      fail("This is not a valid number. A number needs at least one digit.", start);
    }
    if (text[i] === ".") {
      i++;
      if (!/[0-9]/.test(text[i] ?? "")) fail("A decimal point must be followed by at least one digit.", i);
      while (/[0-9]/.test(text[i] ?? "")) i++;
    }
    if (text[i] === "e" || text[i] === "E") {
      i++;
      if (text[i] === "+" || text[i] === "-") i++;
      if (!/[0-9]/.test(text[i] ?? "")) fail("An exponent must have at least one digit.", i);
      while (/[0-9]/.test(text[i] ?? "")) i++;
    }
    return text.slice(start, i);
  }

  function parseValue(depth: number): JsonNode {
    if (depth > MAX_DEPTH) fail("The JSON is nested too deeply to process.");
    skipWs();
    const ch = text[i];
    if (ch === "{") {
      i++;
      const entries: { key: string; keyRaw: string; value: JsonNode }[] = [];
      const seen = new Set<string>();
      skipWs();
      if (text[i] === "}") {
        i++;
        return { t: "object", entries };
      }
      for (;;) {
        skipWs();
        if (text[i] === "}" && entries.length > 0) fail("A trailing comma is not allowed in JSON. Remove the comma before the closing brace.", i - 1);
        if (text[i] !== '"') unexpected("A property name must be written in double quotes.");
        const k = parseString();
        skipWs();
        if (text[i] !== ":") unexpected("A colon (:) is needed between a property name and its value.");
        i++;
        const value = parseValue(depth + 1);
        if (seen.has(k.value)) duplicates.add(k.value);
        seen.add(k.value);
        entries.push({ key: k.value, keyRaw: k.raw, value });
        skipWs();
        if (text[i] === ",") {
          i++;
          continue;
        }
        if (text[i] === "}") {
          i++;
          return { t: "object", entries };
        }
        unexpected("Expected a comma (,) to continue or a closing brace (}) to end the object.");
      }
    }
    if (ch === "[") {
      i++;
      const items: JsonNode[] = [];
      skipWs();
      if (text[i] === "]") {
        i++;
        return { t: "array", items };
      }
      for (;;) {
        skipWs();
        if (text[i] === "]" && items.length > 0) fail("A trailing comma is not allowed in JSON. Remove the comma before the closing bracket.", i - 1);
        items.push(parseValue(depth + 1));
        skipWs();
        if (text[i] === ",") {
          i++;
          continue;
        }
        if (text[i] === "]") {
          i++;
          return { t: "array", items };
        }
        unexpected("Expected a comma (,) to continue or a closing bracket (]) to end the array.");
      }
    }
    if (ch === '"') return { t: "string", raw: parseString().raw };
    if (ch === "-" || (ch !== undefined && ch >= "0" && ch <= "9")) return { t: "number", raw: parseNumber() };
    for (const word of ["true", "false", "null"] as const) {
      if (text.startsWith(word, i)) {
        i += word.length;
        return { t: "literal", raw: word };
      }
    }
    if (ch !== undefined && /[A-Za-z]/.test(ch)) fail("Only true, false and null are allowed as bare words. Text values must be in double quotes.");
    return unexpected("Expected a value: an object, array, string, number, true, false or null.");
  }

  try {
    if (text.trim() === "") fail("There is nothing to check yet. Paste or type some JSON.", 0);
    const node = parseValue(0);
    skipWs();
    if (i < text.length) fail("There is extra content after the end of the JSON value. A JSON document holds only one value.");
    return { ok: true, node, duplicateKeys: [...duplicates] };
  } catch (e) {
    if (!(e instanceof JsonSyntaxError)) throw e;
    const offset = Math.min(e.offset, text.length);
    const before = text.slice(0, offset);
    const line = before.split("\n").length;
    const column = offset - (before.lastIndexOf("\n") + 1) + 1;
    return { ok: false, error: { message: e.message, line, column, offset: offset + shift } };
  }
}

export type FormatOptions = { indent: number | "\t"; sortKeys: boolean };

function print(node: JsonNode, o: FormatOptions, level: number, pretty: boolean): string {
  if (node.t === "string" || node.t === "number" || node.t === "literal") return node.raw;
  const pad = (n: number) => (typeof o.indent === "number" ? " ".repeat(o.indent * n) : "\t".repeat(n));
  if (node.t === "array") {
    if (node.items.length === 0) return "[]";
    const parts = node.items.map((x) => print(x, o, level + 1, pretty));
    return pretty ? `[\n${parts.map((p) => pad(level + 1) + p).join(",\n")}\n${pad(level)}]` : `[${parts.join(",")}]`;
  }
  if (node.entries.length === 0) return "{}";
  const entries = o.sortKeys ? [...node.entries].sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0)) : node.entries;
  const parts = entries.map((e) => `${e.keyRaw}${pretty ? ": " : ":"}${print(e.value, o, level + 1, pretty)}`);
  return pretty ? `{\n${parts.map((p) => pad(level + 1) + p).join(",\n")}\n${pad(level)}}` : `{${parts.join(",")}}`;
}

export const formatJson = (node: JsonNode, o: FormatOptions): string => print(node, o, 0, true);
export const minifyJson = (node: JsonNode, sortKeys = false): string => print(node, { indent: 0, sortKeys }, 0, false);

export type JsonStats = { depth: number; objects: number; arrays: number; keys: number; values: number };

export function jsonStats(node: JsonNode): JsonStats {
  const s: JsonStats = { depth: 0, objects: 0, arrays: 0, keys: 0, values: 0 };
  const walk = (n: JsonNode, d: number) => {
    s.values++;
    s.depth = Math.max(s.depth, d);
    if (n.t === "object") {
      s.objects++;
      s.keys += n.entries.length;
      n.entries.forEach((e) => walk(e.value, d + 1));
    } else if (n.t === "array") {
      s.arrays++;
      n.items.forEach((x) => walk(x, d + 1));
    }
  };
  walk(node, 1);
  return s;
}
