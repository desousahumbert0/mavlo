import Link from "next/link";
import { categoryPath, categoryTexts, sortedCategories } from "@/config/categories";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/config";
import { toolsInCategory } from "@/tools/registry";
import { BrandMark } from "./Icons";

export default function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const legal = [
    ["about", dict.footer.about],
    ["privacy", dict.footer.privacy],
    ["terms", dict.footer.terms],
    ["cookies", dict.footer.cookies],
    ["contact", dict.footer.contact],
  ] as const;
  return (
    <footer className="site-footer">
      <div className="container-page site-footer__grid">
        <div>
          <Link href={`/${locale}`} className="brand-link">
            <BrandMark />
            {siteConfig.name}
          </Link>
          <p style={{ marginTop: ".9rem", maxWidth: "20rem", fontSize: ".9rem", color: "rgb(var(--muted))" }}>{dict.footer.tagline}</p>
          <p style={{ marginTop: "1rem", fontSize: ".9rem" }}>
            <span style={{ color: "rgb(var(--muted))" }}>{dict.footer.contactLabel}: </span>
            <a style={{ fontWeight: 700, color: "rgb(var(--brand))" }} href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
        <nav aria-label={dict.footer.tools}>
          <p className="site-footer__nav-title">{dict.footer.tools}</p>
          <ul>
            {sortedCategories.filter((c) => toolsInCategory(c.id, locale).length > 0).map((c) => (
              <li key={c.id}>
                <Link href={categoryPath(c.id, locale)}>{categoryTexts(c.id, locale).name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={dict.footer.company}>
          <p className="site-footer__nav-title">{dict.footer.company}</p>
          <ul>
            {legal.map(([id, label]) => (
              <li key={id}>
                <Link href={`/${locale}/${id}`}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-page site-footer__legal">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}. {dict.footer.rights}
        </span>
      </div>
    </footer>
  );
}
