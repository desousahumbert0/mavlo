/** Maps every page to its equivalent in each language, so the language switcher can open the translated page. */
import { categoryPath, sortedCategories } from "@/config/categories";
import { locales, type Locale } from "@/i18n/config";
import { toolLanguagePaths, tools, toolsInCategory } from "@/tools/registry";

import type { RouteMap } from "./route-lookup";

export type { RouteMap };

const LEGAL = ["about", "privacy", "terms", "cookies", "contact"];

export function buildRouteMap(): RouteMap {
  const map: RouteMap = {};
  const add = (paths: Partial<Record<Locale, string>>) => {
    for (const l of locales) {
      const p = paths[l];
      if (p) map[p] = paths;
    }
  };
  const every = (build: (l: Locale) => string) => Object.fromEntries(locales.map((l) => [l, build(l)])) as Partial<Record<Locale, string>>;
  add(every((l) => `/${l}`));
  add(every((l) => `/${l}/tools`));
  for (const page of LEGAL) add(every((l) => `/${l}/${page}`));
  for (const c of sortedCategories) {
    const paths: Partial<Record<Locale, string>> = {};
    for (const l of locales) if (toolsInCategory(c.id, l).length > 0) paths[l] = categoryPath(c.id, l);
    add(paths);
  }
  for (const t of tools) add(toolLanguagePaths(t));
  return map;
}

export { alternatePath } from "./route-lookup";
