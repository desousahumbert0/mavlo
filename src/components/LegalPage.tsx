import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { legalContent, type LegalId } from "@/content/legal";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { buildMetadata, pathsForAllLocales } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

function pageContent(locale: Locale, id: LegalId) {
  return (legalContent[locale] ?? legalContent.en)[id];
}

export async function legalMetadata(id: LegalId, params: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = pageContent(locale, id);
  return buildMetadata({ locale, path: `/${locale}/${id}`, languagePaths: pathsForAllLocales((l) => `/${l}/${id}`), title: c.title, description: c.metaDescription });
}

export default async function LegalPage({ id, params }: { id: LegalId; params: Params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const c = pageContent(locale, id);
  return (
    <div className="container-page">
      <div className="text-page">
        <Breadcrumbs
          label={dict.breadcrumbs.label}
          items={[
            { name: dict.nav.home, path: `/${locale}` },
            { name: c.h1, path: `/${locale}/${id}` },
          ]}
        />
        <h1>{c.h1}</h1>
        <p className="text-page__intro">{c.intro}</p>
        {c.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
