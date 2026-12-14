import Link from "next/link";
import { categoryPath, categoryTexts, sortedCategories } from "@/config/categories";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/config";
import { buildRouteMap } from "@/lib/locale-routes";
import { buildSearchIndex } from "@/lib/search-index";
import { toolPath, toolTexts, toolsInCategory } from "@/tools/registry";
import { BrandMark } from "./Icons";
import LanguageSwitcher from "./LanguageSwitcher";
import HeaderSearch from "./HeaderSearch";
import SideMenu from "./SideMenu";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const menuCategories = sortedCategories
    .map((cat) => ({
      id: cat.id,
      name: categoryTexts(cat.id, locale).name,
      path: categoryPath(cat.id, locale),
      tools: toolsInCategory(cat.id, locale).map((tool) => ({
        name: toolTexts(tool, locale).name,
        path: toolPath(tool, locale),
        glyph: tool.config.glyph,
        isNew: Boolean(tool.config.flags?.new),
      })),
    }))
    .filter((cat) => cat.tools.length > 0);
  return (
    <header className="site-header">
      <div className="container-page site-header__inner">
        <div className="site-header__brand">
          <SideMenu
            categories={menuCategories}
            allToolsPath={`/${locale}/tools`}
            labels={{ menu: dict.nav.menu, close: dict.nav.closeMenu, title: dict.nav.menuTitle, allTools: dict.nav.allTools, newBadge: dict.tool.newBadge }}
          />
          <Link href={`/${locale}`} className="brand-link">
            <BrandMark />
            {siteConfig.name}
          </Link>
        </div>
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
