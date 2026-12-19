import type { MetadataRoute } from "next";
import { categoryPath, sortedCategories } from "@/config/categories";
import { absoluteUrl, siteConfig } from "@/config/site";
import { locales, type Locale } from "@/i18n/config";
import { languageAlternates, pathsForAllLocales } from "@/lib/seo";
import { toolLanguagePaths, toolsForLocale, tools, toolsInCategory } from "@/tools/registry";

const LEGAL = ["about", "privacy", "terms", "cookies", "contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const add = (paths: Partial<Record<Locale, string>>, extra: { lastModified?: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }) => {
    const languages = languageAlternates(paths);
    for (const l of locales) {
      const p = paths[l];
      if (p) entries.push({ url: absoluteUrl(p), ...extra, alternates: { languages } });
    }
  };
  const everyLocale = pathsForAllLocales;

  /** Latest tool update overall / per category, used as lastmod for the listing pages. */
  const latestOf = (list: { config: { updated: string } }[]) => list.reduce((m, t) => (t.config.updated > m ? t.config.updated : m), "");
  const siteUpdated = latestOf(tools);

  add(everyLocale((l) => `/${l}`), { lastModified: siteUpdated, priority: 1, changeFrequency: "weekly" });
  add(everyLocale((l) => `/${l}/tools`), { lastModified: siteUpdated, priority: 0.8, changeFrequency: "weekly" });
  for (const c of sortedCategories) {
    const paths: Partial<Record<Locale, string>> = {};
    for (const l of locales) if (toolsInCategory(c.id, l).length > 0) paths[l] = categoryPath(c.id, l);
    if (Object.keys(paths).length > 0)
      add(paths, { lastModified: latestOf(locales.flatMap((l) => toolsInCategory(c.id, l))), priority: 0.8, changeFrequency: "monthly" });
  }
  for (const tool of tools) {
    if (!locales.some((l) => toolsForLocale(l).includes(tool))) continue;
    add(toolLanguagePaths(tool), { lastModified: tool.config.updated, priority: 0.9, changeFrequency: "monthly" });
  }
  for (const page of LEGAL) add(everyLocale((l) => `/${l}/${page}`), { lastModified: siteConfig.legalUpdated, priority: 0.3, changeFrequency: "yearly" });

  return entries;
}
