import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { categories } from "@/config/categories";
import { siteConfig } from "@/config/site";
import { legalContent } from "@/content/legal";
import { defaultLocale, locales } from "@/i18n/config";
import en from "@/i18n/dictionaries/en";
import es from "@/i18n/dictionaries/es";
import { alternatePath } from "@/lib/route-lookup";
import { buildRouteMap } from "@/lib/locale-routes";
import { searchEntries } from "@/lib/search";
import { buildSearchIndex } from "@/lib/search-index";
import { languageAlternates } from "@/lib/seo";
import { getToolBySlug, toolContent, toolLanguagePaths, toolTexts, toolsForLocale } from "@/tools/registry";
import sitemap from "../src/app/sitemap";

type Tree = string | Tree[] | { [k: string]: Tree };
const shape = (v: Tree): unknown => (typeof v === "string" ? "s" : Array.isArray(v) ? v.map(shape) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])));
const strings = (v: Tree, path = ""): [string, string][] => (typeof v === "string" ? [[path, v]] : Array.isArray(v) ? v.flatMap((x, i) => strings(x, `${path}[${i}]`)) : Object.entries(v).flatMap(([k, x]) => strings(x, `${path}.${k}`)));
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");

test("English and Spanish are the two enabled languages and English is the default", () => {
  assert.deepEqual([...locales], ["en", "es"]);
  assert.equal(defaultLocale, "en");
});

test("the Spanish dictionary has exactly the same structure and placeholders as the English one", () => {
  assert.deepEqual(shape(es as unknown as Tree), shape(en as unknown as Tree));
  const enStrings = new Map(strings(en as unknown as Tree));
  for (const [path, text] of strings(es as unknown as Tree)) {
    assert.ok(text.trim().length > 0, `empty Spanish text at ${path}`);
    assert.equal(placeholders(text), placeholders(enStrings.get(path) ?? ""), `placeholders differ at ${path}`);
  }
});

test("legal pages exist in both languages with the same sections and the real e-mail address", () => {
  for (const id of ["about", "privacy", "terms", "cookies", "contact"] as const) {
    assert.equal(legalContent.es![id].sections.length, legalContent.en[id].sections.length, id);
  }
  for (const l of locales) assert.ok(JSON.stringify(legalContent[l]).includes("infomavlotools@gmail.com"), `e-mail missing in ${l}`);
});

test("every category has a Spanish translation with a unique slug", () => {
  const slugs = categories.map((c) => c.texts.es?.slug);
  assert.ok(slugs.every(Boolean));
  assert.equal(new Set(slugs).size, slugs.length);
  for (const c of categories) {
    const t = c.texts.es!;
    assert.ok(t.name && t.title && t.metaDescription && t.h1 && t.blurb && t.intro.length >= 2 && t.faqs.length >= 2, c.id);
  }
});

test("all 28 tools are published in Spanish with real Spanish content", () => {
  const es = toolsForLocale("es").map((t) => t.config.id).sort();
  const en = toolsForLocale("en").map((t) => t.config.id).sort();
  assert.equal(es.length, 28);
  assert.deepEqual(es, en);
  assert.equal(getToolBySlug("es", "editor-de-pdf")?.config.id, "pdf-editor");
  assert.equal(getToolBySlug("es", "editor-de-documentos-word")?.config.id, "docx-editor");
  assert.equal(getToolBySlug("es", "calculadora-de-edad")?.config.id, "age-calculator");
  const slugs = toolsForLocale("es").map((t) => t.config.slugs.es);
  assert.equal(new Set(slugs).size, slugs.length, "Spanish slugs must be unique");
  for (const t of toolsForLocale("es")) {
    const c = toolContent(t, "es");
    assert.ok(c.intro.length >= 2 && c.howTo.length >= 4 && c.faqs.length >= 4 && c.examples.length >= 2, t.config.id);
    if (t.config.id !== "case-converter") assert.ok(!/\b(the|your|with|nothing is uploaded|click|download)\b/i.test(JSON.stringify(c).replace(/“[^”]*”|«[^»]*»/g, "")), `English leaked into the Spanish content of ${t.config.id}`);
    const tx = toolTexts(t, "es");
    assert.ok(tx.metaDescription.length >= 70 && tx.metaDescription.length <= 160, `${t.config.id} meta description length ${tx.metaDescription.length}`);
  }
});

test("the language switcher opens the translated page, or the home page when there is none", () => {
  const routes = buildRouteMap();
  assert.deepEqual(alternatePath(routes, "/en/tools/pdf-editor", "es"), { href: "/es/tools/editor-de-pdf", translated: true });
  assert.deepEqual(alternatePath(routes, "/es/tools/editor-de-pdf", "en"), { href: "/en/tools/pdf-editor", translated: true });
  assert.deepEqual(alternatePath(routes, "/en/tools/word-document-editor/", "es"), { href: "/es/tools/editor-de-documentos-word", translated: true });
  assert.deepEqual(alternatePath(routes, "/en/pdf-tools", "es"), { href: "/es/herramientas-pdf", translated: true });
  assert.deepEqual(alternatePath(routes, "/es/herramientas-de-texto", "en"), { href: "/en/text-tools", translated: true });
  assert.deepEqual(alternatePath(routes, "/en", "es"), { href: "/es", translated: true });
  assert.deepEqual(alternatePath(routes, "/en/tools", "es"), { href: "/es/tools", translated: true });
  assert.deepEqual(alternatePath(routes, "/en/privacy", "es"), { href: "/es/privacy", translated: true });
  assert.deepEqual(alternatePath(routes, "/en/tools/age-calculator", "es"), { href: "/es/tools/calculadora-de-edad", translated: true });
  assert.deepEqual(alternatePath(routes, "/en/converters", "es"), { href: "/es/conversores", translated: true });
  assert.deepEqual(alternatePath(routes, "/en/tools/age-calculator", "en"), { href: "/en/tools/age-calculator", translated: true });
  assert.deepEqual(alternatePath(routes, "/unknown", "es"), { href: "/es", translated: false });
});

test("sitemap and hreflang list both languages for every tool", () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);
  assert.equal(new Set(urls).size, urls.length);
  const pdf = entries.find((e) => e.url.endsWith("/es/tools/editor-de-pdf"));
  assert.ok(pdf, "Spanish PDF editor missing from the sitemap");
  const langs = pdf.alternates?.languages as Record<string, string>;
  assert.ok(langs.en.endsWith("/en/tools/pdf-editor") && langs.es.endsWith("/es/tools/editor-de-pdf") && langs["x-default"].endsWith("/en/tools/pdf-editor"));
  assert.ok(urls.some((u) => u.endsWith("/es/tools/calculadora-de-edad")));
  assert.deepEqual(Object.keys(languageAlternates(toolLanguagePaths(getToolBySlug("en", "age-calculator")!))).sort(), ["en", "es", "x-default"]);
  for (const l of ["/es", "/es/tools", "/es/about", "/es/privacy", "/es/terms", "/es/cookies", "/es/contact", "/es/herramientas-pdf", "/es/herramientas-de-texto"]) assert.ok(urls.some((u) => u.endsWith(l)), l);
  assert.ok(urls.some((u) => u.endsWith("/es/calculadoras")), "Spanish calculators category missing");
});

test("Spanish search finds the Spanish tools", () => {
  const index = buildSearchIndex("es");
  const find = (q: string) => searchEntries(index, q).map((r) => r.title);
  assert.ok(find("editar pdf").includes("Editor de PDF"));
  assert.ok(find("rellenar pdf").includes("Editor de PDF"));
  assert.ok(find("editor de word").includes("Editor de documentos Word"));
  assert.ok(find("docx").includes("Editor de documentos Word"));
  assert.ok(find("edad").includes("Calculadora de edad"));
  assert.ok(find("kilos a libras").includes("Kilos a libras"));
  assert.ok(find("comprimir pdf").includes("Comprimir PDF"));
});

function walk(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    if (f === "node_modules" || f === ".next" || f === "vendor") continue;
    const p = join(dir, f);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

test("the real contact e-mail is used everywhere and no temporary address is left in the source", () => {
  assert.equal(siteConfig.contactEmail, process.env.NEXT_PUBLIC_CONTACT_EMAIL || "infomavlotools@gmail.com");
  const root = process.cwd();
  const files = [...walk(join(root, "src")), join(root, ".env.example")].filter((f) => /\.(ts|tsx|md|json|example)$/.test(f) || f.endsWith(".env.example"));
  for (const f of files) assert.doesNotMatch(readFileSync(f, "utf8"), /hello@example\.com/, `${f} still has the temporary e-mail`);
  const footer = readFileSync(join(root, "src/components/SiteFooter.tsx"), "utf8");
  assert.ok(footer.includes("mailto:${siteConfig.contactEmail}"), "the footer must show the contact e-mail");
});
