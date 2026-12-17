"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { Icon } from "./Icons";

export type ShowcaseEntry = {
  id: string;
  name: string;
  tagline: string;
  glyph: string;
  path: string;
  address: string;
  isNew?: boolean;
};

type Props = {
  locale: Locale;
  title: string;
  text: string;
  openLabel: string;
  newLabel: string;
  entries: ShowcaseEntry[];
};

/**
 * Home showcase: a browser-window frame that previews the star tools from the
 * catalogue. Purely presentational: the tabs switch the preview and the whole
 * frame links to the selected tool page.
 */
export default function HomeShowcase({ title, text, openLabel, newLabel, entries }: Props) {
  const [active, setActive] = useState(0);
  if (entries.length === 0) return null;
  const current = entries[Math.min(active, entries.length - 1)];

  return (
    <section className="showcase" aria-label={title}>
      <div className="showcase__head">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>

      <div className="showcase__tabs" role="tablist" aria-label={title}>
        {entries.map((e, i) => (
          <button
            key={e.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? "showcase__tab showcase__tab--active" : "showcase__tab"}
            onClick={() => setActive(i)}
          >
            {e.name}
            {e.isNew && <span className="badge-new">{newLabel}</span>}
          </button>
        ))}
      </div>

      <Link href={current.path} className="showcase__window" aria-label={`${openLabel}: ${current.name}`}>
        <span className="showcase__bar" aria-hidden="true">
          <span className="showcase__dots">
            <span />
            <span />
            <span />
          </span>
          <span className="showcase__address">{current.address}</span>
        </span>
        <span className="showcase__body">
          <span className="showcase__main">
            <span className="showcase__icon" aria-hidden="true">
              {current.glyph}
            </span>
            <span className="showcase__name">{current.name}</span>
            <span className="showcase__tagline">{current.tagline}</span>
            <span className="showcase__cta">
              {openLabel}
              <Icon name="arrow" size={18} />
            </span>
          </span>
          <span className="showcase__side" aria-hidden="true">
            <span className="showcase__row showcase__row--wide" />
            <span className="showcase__row" />
            <span className="showcase__row showcase__row--mid" />
            <span className="showcase__drop">
              <span className="showcase__drop-icon">+</span>
              <span className="showcase__row showcase__row--short" />
            </span>
            <span className="showcase__progress">
              <span className="showcase__progress-bar" />
            </span>
          </span>
        </span>
      </Link>
    </section>
  );
}
