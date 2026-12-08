import type { ToolContent, ToolTexts } from "../types";

/** Spanish version of a tool page. The registry merges it into the tool by id. */
export type ToolEs = {
  slug: string;
  texts: ToolTexts;
  content: ToolContent;
  /** Extra Spanish search terms. */
  keywords: string[];
  /** Spanish search shortcuts (same queries as the English ones). */
  presets?: { label: string; query: string; keywords?: string[] }[];
};
