/**
 * Reduces any HTML to a small, safe set of document elements. Used for text pasted into the editor and
 * for the HTML produced from a .docx file. Browser only (needs DOMParser).
 */
const HEADINGS = new Set(["H1", "H2", "H3", "H4", "H5", "H6"]);
const KEEP = new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "TABLE", "THEAD", "TBODY", "TFOOT", "TR", "TD", "TH", "BLOCKQUOTE", "HR", "BR", "IMG", "A", "STRONG", "EM", "U", "S", "SUB", "SUP"]);
const RENAME: Record<string, string> = { B: "STRONG", I: "EM", STRIKE: "S", DEL: "S", INS: "U" };
const DROP_WITH_CONTENT = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "NOSCRIPT", "TEMPLATE", "HEAD", "TITLE", "META", "LINK", "SVG", "MATH", "CANVAS", "VIDEO", "AUDIO", "FORM", "SELECT", "TEXTAREA", "BUTTON"]);
const BLOCKS = new Set([...HEADINGS, "P", "UL", "OL", "LI", "TABLE", "THEAD", "TBODY", "TFOOT", "TR", "TD", "TH", "BLOCKQUOTE", "HR", "DIV", "SECTION", "ARTICLE", "PRE", "ADDRESS", "FIGURE", "HEADER", "FOOTER", "MAIN", "ASIDE", "NAV"]);
const ALIGN = new Set(["left", "center", "right", "justify"]);

const SAFE_HREF = /^(https?:|mailto:|tel:)/i;
const SAFE_IMG = /^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]+$/i;

export function isSafeHref(href: string): boolean {
  return SAFE_HREF.test(href.trim());
}

function styleOf(el: Element): { bold: boolean; italic: boolean; underline: boolean; strike: boolean; align: string | null } {
  const css = (el.getAttribute("style") ?? "").toLowerCase();
  const get = (prop: string) => new RegExp(`(?:^|;)\\s*${prop}\\s*:\\s*([^;]+)`).exec(css)?.[1].trim() ?? "";
  const weight = get("font-weight");
  const deco = `${get("text-decoration")} ${get("text-decoration-line")}`;
  const align = get("text-align");
  return {
    bold: weight === "bold" || weight === "bolder" || (/^\d+$/.test(weight) && Number(weight) >= 600),
    italic: get("font-style") === "italic",
    underline: deco.includes("underline"),
    strike: deco.includes("line-through"),
    align: ALIGN.has(align) ? align : null,
  };
}

function clean(source: Node, target: Node, doc: Document): void {
  source.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      target.appendChild(doc.createTextNode(node.textContent ?? ""));
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as Element;
    let tag = el.tagName.toUpperCase();
    if (DROP_WITH_CONTENT.has(tag)) return;
    if (RENAME[tag]) tag = RENAME[tag];

    if (KEEP.has(tag)) {
      const out = doc.createElement(tag.toLowerCase());
      const st = styleOf(el);
      if (st.align && (HEADINGS.has(tag) || ["P", "LI", "TD", "TH", "BLOCKQUOTE"].includes(tag))) out.setAttribute("style", `text-align:${st.align}`);
      if (tag === "A") {
        const href = el.getAttribute("href") ?? "";
        if (isSafeHref(href)) {
          out.setAttribute("href", href.trim());
          out.setAttribute("rel", "noopener noreferrer");
          out.setAttribute("target", "_blank");
        }
      } else if (tag === "IMG") {
        const src = el.getAttribute("src") ?? "";
        if (!SAFE_IMG.test(src)) return;
        out.setAttribute("src", src.replace(/\s+/g, ""));
        out.setAttribute("alt", el.getAttribute("alt") ?? "");
      } else if (tag === "TD" || tag === "TH") {
        for (const a of ["colspan", "rowspan"]) {
          const v = Number(el.getAttribute(a));
          if (Number.isInteger(v) && v > 1 && v < 50) out.setAttribute(a, String(v));
        }
      }
      if (tag !== "IMG" && tag !== "BR" && tag !== "HR") clean(el, out, doc);
      target.appendChild(out);
      return;
    }

    // Unknown wrappers (div, span, font, …): keep the content, and keep basic character formatting.
    const st = styleOf(el);
    let holder: Node = target;
    const wrap = (name: string) => {
      const w = doc.createElement(name);
      holder.appendChild(w);
      holder = w;
    };
    if (BLOCKS.has(tag) && !["UL", "OL", "LI", "TABLE", "TR", "TD", "TH"].includes(tag)) {
      // A block wrapper becomes a paragraph when it holds inline content, so line breaks are kept.
      const hasBlockChild = Array.from(el.children).some((c) => BLOCKS.has(c.tagName.toUpperCase()));
      if (!hasBlockChild) {
        const p = doc.createElement(tag === "PRE" ? "p" : "p");
        if (st.align) p.setAttribute("style", `text-align:${st.align}`);
        holder = p;
        target.appendChild(p);
      }
    }
    if (st.bold) wrap("strong");
    if (st.italic) wrap("em");
    if (st.underline) wrap("u");
    if (st.strike) wrap("s");
    clean(el, holder, doc);
  });
}

export function sanitizeHtml(html: string): string {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const out = parsed.implementation.createHTMLDocument("");
  clean(parsed.body, out.body, out);
  // Drop paragraphs that were created empty by wrappers.
  out.body.querySelectorAll("p").forEach((p) => {
    if (!p.textContent?.trim() && !p.querySelector("img,br")) p.remove();
  });
  return out.body.innerHTML;
}
