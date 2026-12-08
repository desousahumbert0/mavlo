import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/config";
import { buildRouteMap } from "@/lib/locale-routes";
import { buildSearchIndex } from "@/lib/search-index";
import { BrandMark } from "./Icons";
import LanguageSwitcher from "./LanguageSwitcher";
import HeaderSearch from "./HeaderSearch";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <header className="site-header">
      <div className="container-page site-header__inner">
        <Link href={`/${locale}`} className="brand-link">
          <BrandMark />
          {siteConfig.name}
        </Link>
        <HeaderSearch locale={locale} entries={buildSearchIndex(locale)} label={dict.search.label} placeholder={dict.search.placeholder} noResults={dict.search.noResults} />
        <div className="header-actions">
          <nav aria-label="Main">
            <Link href={`/${locale}/tools`} className="nav-link">
              {dict.nav.allTools}
            </Link>
          </nav>
          <LanguageSwitcher locale={locale} routes={buildRouteMap()} label={dict.lang.label} menuLabel={dict.lang.menu} notTranslated={dict.lang.notTranslated} />
          <ThemeToggle label={dict.nav.theme} />
        </div>
      </div>
    </header>
  );
}
