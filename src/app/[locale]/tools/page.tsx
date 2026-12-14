import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryNav from "@/components/CategoryNav";
import { CategoryIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import SearchBox from "@/components/SearchBox";
import ToolCard from "@/components/ToolCard";
import { categoryPath, categoryTexts, sortedCategories } from "@/config/categories";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { buildSearchIndex } from "@/lib/search-index";
import { breadcrumbLd, buildMetadata, itemListLd, pathsForAllLocales } from "@/lib/seo";
import { toolPath, toolTexts, toolsForLocale, toolsInCategory } from "@/tools/registry";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return buildMetadata({
    locale,
    path: `/${locale}/tools`,
    languagePaths: pathsForAllLocales((l) => `/${l}/tools`),
    title: dict.toolsPage.title,
    description: dict.toolsPage.description,
  });
}

export default async function AllToolsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const crumbs = [
    { name: dict.nav.home, path: `/${locale}` },
    { name: dict.toolsPage.h1, path: `/${locale}/tools` },
  ];
  return (
    <div className="container-page" style={{ paddingBottom: "1rem" }}>
      <JsonLd
        data={[
          breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.path }))),
          itemListLd(toolsForLocale(locale).map((t) => ({ name: toolTexts(t, locale).name, path: toolPath(t, locale) }))),
        ]}
      />
      <div className="page-head">
        <Breadcrumbs items={crumbs} label={dict.breadcrumbs.label} />
        <h1 className="page-title">{dict.toolsPage.h1}</h1>
        <p className="page-tagline">{dict.toolsPage.intro}</p>
        <div style={{ marginTop: "1rem", maxWidth: "40rem" }}>
          <SearchBox size="lg" entries={buildSearchIndex(locale)} label={dict.search.label} placeholder={dict.search.placeholder} noResults={dict.search.noResults} />
        </div>
      </div>
      <div className="browse">
        <CategoryNav locale={locale} title={dict.home.categories} label={dict.home.categories} mode="anchor" />
        <div className="browse__main">
          {sortedCategories.map((c) => {
            const list = toolsInCategory(c.id, locale);
            if (list.length === 0) return null;
            return (
              <section key={c.id} id={`cat-${c.id}`} className="section" style={{ paddingTop: 0 }} aria-labelledby={`cat-title-${c.id}`}>
                <header className="cat-head">
                  <CategoryIcon id={c.id} />
                  <h2 id={`cat-title-${c.id}`}>
                    <Link href={categoryPath(c.id, locale)}>{categoryTexts(c.id, locale).name}</Link>
                  </h2>
                  <Link href={categoryPath(c.id, locale)} className="link-more">
                    {dict.home.viewAll} →
                  </Link>
                </header>
                <div className="grid-cards grid-cards--wide">
                  {list.map((t) => (
                    <ToolCard key={t.config.id} tool={t} locale={locale} newLabel={dict.tool.newBadge} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
