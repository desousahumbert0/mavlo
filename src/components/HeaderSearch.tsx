"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { SearchEntry } from "@/lib/search";
import SearchBox from "./SearchBox";

type Props = { locale: Locale; entries: SearchEntry[]; label: string; placeholder: string; noResults: string };

/** The header search is hidden on the home page, where a larger search box already sits in the hero. */
export default function HeaderSearch({ locale, ...rest }: Props) {
  const pathname = usePathname() ?? "";
  if (pathname === `/${locale}` || pathname === `/${locale}/`) return null;
  return (
    <div className="site-header__search">
      <SearchBox {...rest} />
    </div>
  );
}
