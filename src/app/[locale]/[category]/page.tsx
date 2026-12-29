import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryNav from "@/components/CategoryNav";
import Faq from "@/components/Faq";
import { CategoryIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import ToolCard from "@/components/ToolCard";
import { categoryBySlug, categoryPath, categoryTexts, sortedCategories } from "@/config/categories";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { fmt, getDictionary } from "@/i18n/dictionary";
import { breadcrumbLd, buildMetadata, faqLd, itemListLd } from "@/lib/seo";
import { toolPath, toolTexts, toolsInCategory } from "@/tools/registry";

export const dynamicParams = false;

type Props = { params: Promise<{ locale: string; category: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    sortedCategories.filter((c) => toolsInCategory(c.id, locale).length > 0).map((c) => ({ locale, category: categoryTexts(c.id, locale).slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isLocale(locale)) return {};
  const cat = categoryBySlug(locale, category);
  if (!cat) return {};
  const t = categoryTexts(cat.id, locale);
  const languagePaths: Partial<Record<Locale, string>> = {};
  for (const l of locales) if (toolsInCategory(cat.id, l).length > 0) languagePaths[l] = categoryPath(cat.id, l);
  return buildMetadata({ locale, path: categoryPath(cat.id, locale), languagePaths, title: t.title, description: t.metaDescription, ogSubtitle: t.name });
}

export default async function CategoryPage({ params }: Props) {
  const { locale, category } = await params;
  if (!isLocale(locale)) notFound();
  const cat = categoryBySlug(locale, category);
  if (!cat) notFound();
  const dict = await getDictionary(locale);
  const t = categoryTexts(cat.id, locale);
  const list = toolsInCategory(cat.id, locale);
  const crumbs = [
    { name: dict.nav.home, path: `/${locale}` },
    { name: t.name, path: categoryPath(cat.id, locale) },
  ];

  return (
    <div className="container-page" style={{ paddingBottom: "1rem" }}>
      <JsonLd data={[breadcrumbLd(crumbs), itemListLd(list.map((x) => ({ name: toolTexts(x, locale).name, path: toolPath(x, locale) }))), faqLd(t.faqs)]} />
      <div className="page-head">
        <Breadcrumbs items={crumbs} label={dict.breadcrumbs.label} />
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: ".9rem" }}>
          <CategoryIcon id={cat.id} size={24} />
          <h1 className="page-title" style={{ marginTop: 0 }}>
            {t.h1}
          </h1>
        </div>
        <div className="doc__lead" style={{ marginTop: "1rem", color: "rgb(var(--muted))" }}>
          {t.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      <div className="browse">
        <CategoryNav locale={locale} title={dict.home.categories} label={dict.home.categories} mode="page" current={cat.id} />
        <section className="browse__main section" style={{ paddingTop: "1rem" }} aria-labelledby="cat-tools">
          <div className="section__head">
            <h2 id="cat-tools" className="section__title">
              {dict.category.tools}
            </h2>
          </div>
          <div className="grid-cards grid-cards--wide">
            {list.map((x) => (
              <ToolCard key={x.config.id} tool={x} locale={locale} newLabel={dict.tool.newBadge} />
            ))}
          </div>
        </section>
      </div>

      <section className="doc" style={{ marginTop: 0 }} aria-labelledby="cat-faq">
        <div>
          <h2 id="cat-faq">{fmt(dict.category.faq, { category: t.name })}</h2>
          <Faq items={t.faqs} />
        </div>
      </section>

    </div>
  );
}
