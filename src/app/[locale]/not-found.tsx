import Link from "next/link";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export default async function NotFound() {
  const dict = await getDictionary(defaultLocale);
  return (
    <div className="container-page" style={{ textAlign: "center", padding: "5rem 1rem" }}>
      <p style={{ fontSize: "4.5rem", fontWeight: 800, lineHeight: 1, background: "linear-gradient(135deg, rgb(var(--brand)), rgb(var(--brand-2)))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>404</p>
      <h1 className="page-title">{dict.notFound.title}</h1>
      <p className="page-tagline" style={{ marginInline: "auto" }}>
        {dict.notFound.text}
      </p>
      <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: ".75rem" }}>
        <Link href={`/${defaultLocale}`} className="btn btn-primary">
          {dict.notFound.home}
        </Link>
        <Link href={`/${defaultLocale}/tools`} className="btn">
          {dict.notFound.tools}
        </Link>
      </div>
    </div>
  );
}
