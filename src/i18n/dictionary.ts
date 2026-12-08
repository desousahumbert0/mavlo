import type { Locale } from "./config";
import en from "./dictionaries/en";

export type Dictionary = typeof en;

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: async () => en,
  es: () => import("./dictionaries/es").then((m) => m.default),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}

export { fmt } from "@/lib/fmt";
