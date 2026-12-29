import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import { Icon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import ToolCard from "@/components/ToolCard";
import { TrProvider } from "@/i18n/tr";
import { uiEs } from "@/tools/ui-es";
import { categoryPath, categoryTexts } from "@/config/categories";
import { absoluteUrl } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { fmt, getDictionary } from "@/i18n/dictionary";
import { assertSiteQuality } from "@/lib/quality";
import { breadcrumbLd, buildMetadata, faqLd, webApplicationLd } from "@/lib/seo";
import { getToolBySlug, relatedTools, toolContent, toolLanguagePaths, toolPath, toolSlug, toolTexts, toolsForLocale } from "@/tools/registry";

export const dynamicParams = false;

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  assertSiteQuality();
  return locales.flatMap((locale) => toolsForLocale(locale).map((t) => ({ locale, slug: toolSlug(t, locale) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const tool = getToolBySlug(locale, slug);
  if (!tool) return {};
  const t = toolTexts(tool, locale);
  return buildMetadata({
    locale,
    path: toolPath(tool, locale),
    languagePaths: toolLanguagePaths(tool),
    title: t.title,
    description: t.metaDescription,
    ogSubtitle: categoryTexts(tool.config.category, locale).name,
  });
}

export default async function ToolPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const tool = getToolBySlug(locale, slug);
  if (!tool) notFound();

  const dict = await getDictionary(locale);
  const t = toolTexts(tool, locale);
  const c = toolContent(tool, locale);
  const category = categoryTexts(tool.config.category, locale);
  const related = relatedTools(tool, locale);
  const Tool = tool.Tool;
  const uiDict = locale === "en" ? {} : (uiEs[tool.config.id] ?? {});

  const crumbs = [
    { name: dict.nav.home, path: `/${locale}` },
    { name: category.name, path: categoryPath(tool.config.category, locale) },
    { name: t.name, path: toolPath(tool, locale) },
  ];

  return (
    <div className="container-page" style={{ maxWidth: "62rem", paddingBottom: "1rem" }}>
      <JsonLd
        data={[
          webApplicationLd({ name: t.name, description: t.metaDescription, url: absoluteUrl(toolPath(tool, locale)), locale }),
          faqLd(c.faqs),
          breadcrumbLd(crumbs),
        ]}
      />
      <header className="page-head">
        <Breadcrumbs items={crumbs} label={dict.breadcrumbs.label} />
        <h1 className="page-title">{t.h1}</h1>
        <p className="page-tagline">{t.tagline}</p>
        <div className="badges">
          {dict.tool.badges.map((b, i) => (
            <span key={b} className="badge">
              <Icon name={["lock", "gift", "shield"][i] ?? "check"} size={14} />
              {b}
            </span>
          ))}
        </div>
      </header>

      {c.quickAnswer && (
        <section aria-label={t.name} className="quick-answer">
          <p>{c.quickAnswer}</p>
        </section>
      )}

      <section aria-label={t.name} className="workbench">
        <TrProvider locale={locale} dict={uiDict}>
          <Tool locale={locale} />
        </TrProvider>
      </section>

      <AdSlot slot="below-tool" label={dict.tool.ad} />

      <article className="doc">
        <section className="doc__lead">
          {c.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section aria-labelledby="how-to">
          <h2 id="how-to">{fmt(dict.tool.howToUse, { tool: t.name })}</h2>
          <ol>
            {c.howTo.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="how-it-works">
          <h2 id="how-it-works">{fmt(dict.tool.howItWorks, { tool: t.name })}</h2>
          <div className="prose">
            {c.howItWorks.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {c.howItWorks.formula && <pre className="formula">{c.howItWorks.formula}</pre>}
        </section>

        <section aria-labelledby="examples">
          <h2 id="examples">{dict.tool.examples}</h2>
          <div className="example-grid">
            {c.examples.map((e) => (
              <div key={e.title} className="example">
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </div>
            ))}
          </div>
        </section>

        <AdSlot slot="in-content" label={dict.tool.ad} />

        <section aria-labelledby="use-cases">
          <h2 id="use-cases">{fmt(dict.tool.useCases, { tool: t.name })}</h2>
          <ul className="list">
            {c.useCases.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </section>

        {c.tips && c.tips.length > 0 && (
          <section aria-labelledby="tips">
            <h2 id="tips">{fmt(dict.tool.tips, { tool: t.name })}</h2>
            <ul className="list">
              {c.tips.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="faq">
          <h2 id="faq">{fmt(dict.tool.faq, { tool: t.name })}</h2>
          <Faq items={c.faqs} />
        </section>

        {related.length > 0 && (
          <section aria-labelledby="related" className="related-block">
            <h2 id="related">{dict.tool.related}</h2>
            <div className="grid-cards" style={{ marginTop: "1rem" }}>
              {related.map((r) => (
                <ToolCard key={r.config.id} tool={r} locale={locale} newLabel={dict.tool.newBadge} />
              ))}
            </div>
            <p style={{ marginTop: "1rem" }}>
              <Link className="link-more" href={categoryPath(tool.config.category, locale)}>
                {fmt(dict.tool.moreIn, { category: category.name })} →
              </Link>
            </p>
          </section>
        )}
      </article>
    </div>
  );
}
