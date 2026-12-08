import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { toolPath, toolTexts } from "@/tools/registry";
import type { ToolModule } from "@/tools/types";
import { Icon } from "./Icons";

type Props = { tool: ToolModule; locale: Locale; newLabel: string; categoryLabel?: string; feature?: boolean };

export default function ToolCard({ tool, locale, newLabel, categoryLabel, feature }: Props) {
  const t = toolTexts(tool, locale);
  return (
    <Link href={toolPath(tool, locale)} className={feature ? "tool-card tool-card--feature" : "tool-card"}>
      <span aria-hidden="true" className="tool-card__icon">
        {tool.config.glyph}
      </span>
      <span className="tool-card__body">
        <span className="tool-card__title">
          {t.name}
          {tool.config.flags?.new && <span className="badge-new">{newLabel}</span>}
        </span>
        <span className="tool-card__text">{t.tagline}</span>
        {categoryLabel && <span className="tool-card__cat">{categoryLabel}</span>}
      </span>
      <Icon name="arrow" size={18} className="tool-card__arrow" />
    </Link>
  );
}
