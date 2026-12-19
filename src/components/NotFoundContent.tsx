import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import ToolCard from "@/components/ToolCard";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { buildSearchIndex } from "@/lib/search-index";
import { toolsForLocale } from "@/tools/registry";
import type { ToolModule } from "@/tools/types";

/**
 * Tools featured on the 404 page, in order. The first entries are the pages
 * with the most Search Console impressions (date and age calculators), then
 * other widely used tools; any remaining slots are filled with tools flagged
 * as popular, mirroring the home page grid.
 */
const FEATURED_IDS = ["date-calculator", "age-calculator", "image-compressor", "merge-pdf", "remove-image-background"];

function featuredTools(locale: Locale): ToolModule[] {
  const all = toolsForLocale(locale);
  const byId = new Map(all.map((t) => [t.config.id, t]));
  const featured: ToolModule[] = [];
  for (const id of FEATURED_IDS) {
    const tool = byId.get(id);
    if (tool) featured.push(tool);
  }
  for (const tool of all) {
    if (featured.length >= 6) break;
    if (tool.config.flags?.popular && !featured.includes(tool)) featured.push(tool);
  }
  return featured;
}

export default function NotFoundContent({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const featured = featuredTools(locale);
  return (
    <div className="container-page" style={{ paddingBottom: "1rem" }}>
      <div style={{ textAlign: "center", padding: "4rem 1rem 1rem" }}>
        <p
          aria-hidden="true"
          style={{
            fontSize: "4.5rem",
            fontWeight: 800,
            lineHeight: 1,
            background: "linear-gradient(135deg, rgb(var(--brand)), rgb(var(--brand-2)))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          404
        </p>
        <h1 className="page-title">{dict.notFound.title}</h1>
        <p className="page-tagline" style={{ marginInline: "auto" }}>
          {dict.notFound.text}
        </p>
        <div style={{ maxWidth: "36rem", margin: "2rem auto 0", textAlign: "left" }}>
          <SearchBox size="lg" entries={buildSearchIndex(locale)} label={dict.search.label} placeholder={dict.search.placeholder} noResults={dict.search.noResults} />
        </div>
        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: ".75rem" }}>
          <Link href={`/${locale}`} className="btn btn-primary">
            {dict.notFound.home}
          </Link>
          <Link href={`/${locale}/tools`} className="btn">
            {dict.notFound.tools}
          </Link>
        </div>
      </div>

      {featured.length > 0 && (
        <section className="section" aria-labelledby="notfound-popular">
          <div className="section__head">
            <h2 id="notfound-popular" className="section__title">
              {dict.home.popular}
            </h2>
          </div>
          <div className="popular">
            {featured.map((t) => (
              <ToolCard key={t.config.id} tool={t} locale={locale} newLabel={dict.tool.newBadge} feature />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
