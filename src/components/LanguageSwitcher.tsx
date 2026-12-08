"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { alternatePath, type RouteMap } from "@/lib/route-lookup";

type Props = { locale: Locale; routes: RouteMap; label: string; menuLabel: string; notTranslated: string };

/** Language dropdown for the header. Each option links to the same page in that language when it exists. */
export default function LanguageSwitcher({ locale, routes, label, menuLabel, notTranslated }: Props) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (locales.length < 2) return null;

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${localeNames[locale]}`}
        onClick={() => setOpen((o) => !o)}
        className="lang-btn"
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
        </svg>
        <span>{locale.toUpperCase()}</span>
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={open ? "rotate-180" : ""}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul role="menu" aria-label={menuLabel} className="menu">
          {locales.map((l) => {
            const { href, translated } = alternatePath(routes, pathname, l);
            const current = l === locale;
            return (
              <li key={l} role="none">
                <Link
                  role="menuitem"
                  href={href}
                  hrefLang={l}
                  lang={l}
                  aria-current={current ? "true" : undefined}
                  title={translated || current ? undefined : notTranslated.replace("{language}", localeNames[l])}
                  onClick={() => setOpen(false)}
                  data-missing={!translated && !current}
                >
                  <span>{localeNames[l]}</span>
                  {current ? (
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  ) : (
                    !translated && <span className="sr-only">{notTranslated.replace("{language}", localeNames[l])}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
