import Link from "next/link";
import { categoryPath, categoryTexts, sortedCategories } from "@/config/categories";
import type { Locale } from "@/i18n/config";
import { toolsInCategory } from "@/tools/registry";
import { CategoryIcon } from "./Icons";

type Props = {
  locale: Locale;
  title: string;
  label: string;
  /** "anchor" links to sections of the current page, "page" links to each category page. */
  mode: "anchor" | "page";
  current?: string;
};

/** Category navigation: sticky sidebar on desktop, horizontally scrollable tab bar on mobile. */
export default function CategoryNav({ locale, title, label, mode, current }: Props) {
  const items = sortedCategories.filter((c) => toolsInCategory(c.id, locale).length > 0);
  return (
    <nav className="catnav" aria-label={label}>
      <p className="catnav__title">{title}</p>
      <ul>
        {items.map((c) => (
          <li key={c.id}>
            <Link href={mode === "anchor" ? `#cat-${c.id}` : categoryPath(c.id, locale)} aria-current={current === c.id ? "true" : undefined}>
              <span className="catnav__icon" aria-hidden="true">
                <CategoryIcon id={c.id} size={14} />
              </span>
              <span>{categoryTexts(c.id, locale).name}</span>
              <span className="catnav__count">{toolsInCategory(c.id, locale).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
