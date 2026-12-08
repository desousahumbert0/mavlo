import Link from "next/link";

export default function Breadcrumbs({ items, label }: { items: { name: string; path?: string }[]; label: string }) {
  return (
    <nav aria-label={label}>
      <ol className="crumbs">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.name}-${i}`} style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
              {item.path && !last ? <Link href={item.path}>{item.name}</Link> : <span aria-current={last ? "page" : undefined}>{item.name}</span>}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
