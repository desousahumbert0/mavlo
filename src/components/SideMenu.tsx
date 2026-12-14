"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CategoryIcon, Icon } from "./Icons";

export type SideMenuTool = { name: string; path: string; glyph: string; isNew?: boolean };
export type SideMenuCategory = { id: string; name: string; path: string; tools: SideMenuTool[] };

type Props = {
  categories: SideMenuCategory[];
  labels: { menu: string; close: string; title: string; allTools: string; newBadge: string };
  allToolsPath: string;
};

/** Hamburger button + left drawer with accordion categories linking to every tool. */
export default function SideMenu({ categories, labels, allToolsPath }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(categories[0]?.id ?? null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="icon-btn side-menu__toggle"
        aria-label={labels.menu}
        aria-expanded={open}
        aria-controls="side-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="menu" size={20} />
      </button>
      {/* Portal to <body>: the sticky header's backdrop-filter would otherwise
          become the containing block for these fixed elements and clip the
          drawer to the header's height on mobile. */}
      {mounted && createPortal(
        <>
      {open && <button type="button" className="side-menu__backdrop" aria-label={labels.close} onClick={close} />}
      <aside id="side-menu" className={open ? "side-menu side-menu--open" : "side-menu"} aria-hidden={!open} inert={!open ? true : undefined}>
        <div className="side-menu__head">
          <p className="side-menu__title">{labels.title}</p>
          <button ref={closeRef} type="button" className="icon-btn" aria-label={labels.close} onClick={close}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <nav className="side-menu__nav" aria-label={labels.title}>
          <Link href={allToolsPath} className="side-menu__all" onClick={() => setOpen(false)}>
            <Icon name="default" size={18} />
            {labels.allTools}
          </Link>
          <ul className="side-menu__cats">
            {categories.map((cat) => {
              const isOpen = expanded === cat.id;
              return (
                <li key={cat.id} className="side-menu__cat">
                  <div className="side-menu__cat-row">
                    <Link href={cat.path} className="side-menu__cat-link" onClick={() => setOpen(false)}>
                      <CategoryIcon id={cat.id} size={16} />
                      <span>{cat.name}</span>
                      <span className="side-menu__count">{cat.tools.length}</span>
                    </Link>
                    <button
                      type="button"
                      className="side-menu__expand"
                      aria-expanded={isOpen}
                      aria-controls={`side-menu-tools-${cat.id}`}
                      aria-label={`${cat.name}: ${labels.title}`}
                      onClick={() => setExpanded(isOpen ? null : cat.id)}
                    >
                      <Icon name="chevron" size={16} className={isOpen ? "side-menu__chev side-menu__chev--open" : "side-menu__chev"} />
                    </button>
                  </div>
                  {isOpen && (
                    <ul id={`side-menu-tools-${cat.id}`} className="side-menu__tools">
                      {cat.tools.map((tool) => (
                        <li key={tool.path}>
                          <Link href={tool.path} onClick={() => setOpen(false)}>
                            <span className="side-menu__glyph" aria-hidden="true">{tool.glyph}</span>
                            <span>{tool.name}</span>
                            {tool.isNew && <span className="badge-new">{labels.newBadge}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
        </>,
        document.body,
      )}
    </>
  );
}
