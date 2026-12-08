"use client";

import { createContext, useCallback, useContext } from "react";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";

export type Tr = (text: string | null | undefined, ...args: (string | number)[]) => string;

type Value = { locale: Locale; dict: Record<string, string> };
const Ctx = createContext<Value>({ locale: "en", dict: {} });

/** Makes the tool interface language available to every component below it. */
export function TrProvider({ locale, dict, children }: { locale: Locale; dict: Record<string, string>; children: ReactNode }) {
  return <Ctx.Provider value={{ locale, dict }}>{children}</Ctx.Provider>;
}

/**
 * Returns the translator for the current page language. English text is the key; when a
 * translation is missing the English text is shown (never an empty string). `{0}`, `{1}`… are
 * replaced by the extra arguments, so word order can differ between languages.
 */
export function useTr(): Tr {
  const { dict } = useContext(Ctx);
  return useCallback<Tr>((text, ...args) => translate(dict, text ?? "", args), [dict]);
}

type Pattern = { re: RegExp; to: string };
const patternCache = new WeakMap<Record<string, string>, Pattern[]>();

/** Keys with {0}, {1}… also match English messages that were built elsewhere with the values already filled in. */
function patternsOf(dict: Record<string, string>): Pattern[] {
  let list = patternCache.get(dict);
  if (!list) {
    list = [];
    for (const key of Object.keys(dict)) {
      if (!/\{\d+\}/.test(key)) continue;
      const src = key
        .split(/(\{\d+\})/)
        .map((part) => (/^\{\d+\}$/.test(part) ? "([\\s\\S]*?)" : part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))
        .join("");
      list.push({ re: new RegExp(`^${src}$`), to: dict[key] });
    }
    patternCache.set(dict, list);
  }
  return list;
}

function translate(dict: Record<string, string>, text: string, args: (string | number)[]): string {
  const direct = dict[text];
  if (direct !== undefined) return args.length ? fill(direct, args) : direct;
  if (!text || args.length) return args.length ? fill(text, args) : text;
  for (const { re, to } of patternsOf(dict)) {
    const m = re.exec(text);
    if (m) return fill(to, m.slice(1));
  }
  return text;
}

function fill(t: string, args: (string | number)[]): string {
  return t.replace(/\{(\d+)\}/g, (_, i) => String(args[Number(i)] ?? ""));
}

export function useLocale(): Locale {
  return useContext(Ctx).locale;
}
