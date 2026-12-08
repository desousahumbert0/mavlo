/** Tiny template helper: fmt("Hello {name}", { name: "you" }). Kept free of imports so client code stays small. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}
