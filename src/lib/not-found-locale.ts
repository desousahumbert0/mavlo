import { headers } from "next/headers";
import { unstable_rootParams } from "next/server";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

/**
 * Locale for the 404 pages. `not-found` components receive no route params,
 * so the locale is recovered first from the root params (available when the
 * 404 renders inside the `[locale]` subtree) and otherwise from the request
 * path, which the middleware exposes as the `x-pathname` header (used by the
 * global not-found for routes outside the locale subtree). Unknown or
 * missing values fall back to the default locale.
 */
export async function notFoundLocale(): Promise<Locale> {
  try {
    const root = await unstable_rootParams();
    if (typeof root.locale === "string" && isLocale(root.locale)) return root.locale;
  } catch {
    // Root params are unavailable outside the app router render tree.
  }
  try {
    const pathname = (await headers()).get("x-pathname") ?? "";
    const firstSegment = pathname.split("/").filter(Boolean)[0] ?? "";
    if (isLocale(firstSegment)) return firstSegment;
  } catch {
    // Headers are unavailable while prerendering; use the default locale.
  }
  return defaultLocale;
}
