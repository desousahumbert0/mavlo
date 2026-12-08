import type { Locale } from "@/i18n/config";

export type RouteMap = Record<string, Partial<Record<Locale, string>>>;

const clean = (pathname: string): string => {
  const noQuery = pathname.split(/[?#]/)[0];
  return noQuery.length > 1 ? noQuery.replace(/\/+$/, "") : noQuery;
};

/** Where the language switcher should send the visitor: the translated page, or that language's home page when there is none. */
export function alternatePath(routes: RouteMap, pathname: string, target: Locale): { href: string; translated: boolean } {
  const found = routes[clean(pathname)]?.[target];
  return found ? { href: found, translated: true } : { href: `/${target}`, translated: false };
}
