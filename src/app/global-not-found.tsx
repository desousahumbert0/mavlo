import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import NotFoundContent from "@/components/NotFoundContent";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n/dictionary";
import { notFoundLocale } from "@/lib/not-found-locale";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });

// Runs before the first paint so the saved light/dark choice never flashes.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("mavlo-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#080d12" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `Page not found | ${siteConfig.name}`,
  robots: { index: false, follow: false },
};

/**
 * Branded 404 for unmatched routes. This app keeps its root layout inside
 * `app/[locale]/`, so Next.js cannot pick a layout for unknown paths and
 * falls back to its default 404 unless a global not-found is provided
 * (requires `experimental.globalNotFound` in next.config.ts). It renders a
 * full document, like the locale layout, in the locale taken from the URL.
 */
export default async function GlobalNotFound() {
  const locale = await notFoundLocale();
  const dict = await getDictionary(locale);
  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-fg">
          {dict.nav.skip}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main id="main" className="flex-1">
          <NotFoundContent locale={locale} dict={dict} />
        </main>
        <SiteFooter locale={locale} dict={dict} />
        <Analytics />
      </body>
    </html>
  );
}
