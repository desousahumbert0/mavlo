import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryIcon, Icon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import HomeShowcase, { type ShowcaseEntry } from "@/components/HomeShowcase";
import SearchBox from "@/components/SearchBox";
import ToolCard from "@/components/ToolCard";
import { categoryPath, categoryTexts, sortedCategories } from "@/config/categories";
import { siteConfig } from "@/config/site";
import { isLocale } from "@/i18n/config";
import { fmt, getDictionary } from "@/i18n/dictionary";
import { buildSearchIndex } from "@/lib/search-index";
import { buildMetadata, pathsForAllLocales, websiteLd } from "@/lib/seo";
import { toolPath, toolsForLocale, toolsInCategory, toolTexts } from "@/tools/registry";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return buildMetadata({
    locale,
    path: `/${locale}`,
    languagePaths: pathsForAllLocales((l) => `/${l}`),
    title: fmt(dict.home.title, { brand: siteConfig.name }),
    description: dict.home.description,
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const all = toolsForLocale(locale);
  const popular = all.filter((t) => t.config.flags?.popular);
  const fresh = all.filter((t) => t.config.flags?.new && !t.config.flags?.popular);
  const categories = sortedCategories.filter((c) => toolsInCategory(c.id, locale).length > 0);
  const featureIcons = ["shield", "zap", "gift"];
  const host = siteConfig.url.includes("localhost") ? "mavlotools.com" : siteConfig.url.replace(/^https?:\/\//, "");
  const showcaseEntries: ShowcaseEntry[] = popular.slice(0, 5).map((t) => {
    const texts = toolTexts(t, locale);
    const path = toolPath(t, locale);
    return {
      id: t.config.id,
      name: texts.name,
      tagline: texts.tagline,
      glyph: t.config.glyph,
      path,
      address: `${host}${path}`,
      isNew: Boolean(t.config.flags?.new),
    };
  });

  return (
    <>
      <JsonLd data={websiteLd(locale)} />

      <section className="hero hero--center">
        <div className="container-page hero__inner hero__inner--center">
          <h1 className="hero__title">{dict.home.h1}</h1>
          <p className="hero__sub">{dict.home.subtitle}</p>
          <div className="hero__search">
            <SearchBox size="lg" entries={buildSearchIndex(locale)} label={dict.search.label} placeholder={dict.search.placeholder} noResults={dict.search.noResults} />
          </div>
          <div className="hero__quick">
            <span className="hero__quick-label">{dict.home.quick}</span>
            {popular.slice(0, 5).map((t) => (
              <Link key={t.config.id} href={toolPath(t, locale)} className="chip">
                {toolTexts(t, locale).name}
              </Link>
            ))}
          </div>
          <div className="hero__trust" aria-label={dict.home.badges.join(", ")}>
            <span className="hero__trust-stat">
              <strong>{all.length}</strong> {dict.footer.tools}
            </span>
            <span className="hero__trust-dot" aria-hidden="true" />
            <span className="hero__trust-stat">
              <strong>{categories.length}</strong> {dict.home.categories}
            </span>
            <span className="hero__trust-dot" aria-hidden="true" />
            <ul className="hero__trust-badges">
              {dict.home.badges.map((b) => (
                <li key={b}>
                  <Icon name="check" size={18} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="container-page">
        <HomeShowcase
          locale={locale}
          title={dict.home.showcaseTitle}
          text={dict.home.showcaseText}
          openLabel={dict.home.showcaseOpen}
          newLabel={dict.tool.newBadge}
          entries={showcaseEntries}
        />

        {popular.length > 0 && (
          <section className="section" aria-labelledby="home-popular">
            <div className="section__head">
              <h2 id="home-popular" className="section__title">
                {dict.home.popular}
              </h2>
              <Link href={`/${locale}/tools`} className="link-more">
                {dict.home.ctaButton} →
              </Link>
            </div>
            <div className="popular">
              {popular.slice(0, 6).map((t) => (
                <ToolCard key={t.config.id} tool={t} locale={locale} newLabel={dict.tool.newBadge} feature />
              ))}
            </div>
          </section>
        )}

        {fresh.length > 0 && (
          <section className="section" aria-labelledby="home-new">
            <div className="section__head">
              <h2 id="home-new" className="section__title">
                {dict.home.newTools}
              </h2>
            </div>
            <div className="grid-cards grid-cards--wide">
              {fresh.slice(0, 8).map((t) => (
                <ToolCard key={t.config.id} tool={t} locale={locale} newLabel={dict.tool.newBadge} />
              ))}
            </div>
          </section>
        )}

        {categories.map((c, i) => {
          const texts = categoryTexts(c.id, locale);
          const list = toolsInCategory(c.id, locale);
          const alt = i % 2 === 1;
          return (
            <section key={c.id} id={`cat-${c.id}`} className={alt ? "cat-block cat-block--alt" : "cat-block"} aria-labelledby={`cat-title-${c.id}`}>
              <header className="cat-head cat-head--big">
                <span className="cat-head__icon">
                  <CategoryIcon id={c.id} size={30} />
                </span>
                <div className="cat-head__texts">
                  <h2 id={`cat-title-${c.id}`}>{texts.name}</h2>
                  <p>
                    {texts.blurb} · {list.length === 1 ? dict.category.toolsCountOne : fmt(dict.category.toolsCount, { n: list.length })}
                  </p>
                </div>
                <Link href={categoryPath(c.id, locale)} className="link-more">
                  {dict.home.viewAll} →
                </Link>
              </header>
              <div className="grid-cards grid-cards--wide">
                {list.map((t, ti) => (
                  <ToolCard key={t.config.id} tool={t} locale={locale} newLabel={dict.tool.newBadge} feature={ti === 0} />
                ))}
              </div>
            </section>
          );
        })}

        <section className="section" aria-labelledby="home-features">
          <h2 id="home-features" className="sr-only">
            {dict.home.featuresTitle}
          </h2>
          <div className="features">
            {dict.home.features.map((f, i) => (
              <div key={f.title} className="feature">
                <CategoryIcon id={featureIcons[i] ?? "default"} size={22} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }} aria-labelledby="home-about">
          <div className="section__head">
            <h2 id="home-about" className="section__title">
              {dict.home.aboutTitle}
            </h2>
          </div>
          <p style={{ maxWidth: "46rem", color: "rgb(var(--muted))", lineHeight: 1.7, margin: 0 }}>{dict.home.aboutText}</p>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="cta">
            <div>
              <h2>{dict.home.ctaTitle}</h2>
              <p>{dict.home.ctaText}</p>
            </div>
            <Link href={`/${locale}/tools`} className="btn">
              {dict.home.ctaButton}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
