import NotFoundContent from "@/components/NotFoundContent";
import { getDictionary } from "@/i18n/dictionary";
import { notFoundLocale } from "@/lib/not-found-locale";

/**
 * 404 shown for `notFound()` calls inside the locale subtree (rendered
 * within the locale layout, so header and footer come from there). The
 * locale is recovered from the request path; unmatched routes at the root
 * are handled by `app/global-not-found.tsx` instead.
 */
export default async function NotFound() {
  const locale = await notFoundLocale();
  const dict = await getDictionary(locale);
  return <NotFoundContent locale={locale} dict={dict} />;
}
