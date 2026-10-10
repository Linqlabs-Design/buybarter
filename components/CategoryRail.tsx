import Link from "next/link";
import { categories, categoryPath } from "@/data/categories";
import { CategoryIcon } from "./CategoryIcon";

// Category navigation beside the grid: a sticky list from md up, a scrollable chip row on phones.
export function CategoryRail({ activeSlug }: { activeSlug?: string }) {
  const items = [{ slug: "", name: "All Categories", href: "/explore", icon: null }, ...categories.map((c) => ({ ...c, href: categoryPath(c) }))];
  return (
    <nav aria-label="Categories" className="w-full md:w-60 md:shrink-0">
      <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:sticky md:top-[calc(var(--bb-header-h)+24px)] md:mx-0 md:flex-col md:gap-0.5 md:overflow-visible md:px-0">
        {items.map((c) => {
          const on = (c.slug || undefined) === activeSlug;
          return (
            <li key={c.href} className="shrink-0">
              <Link
                href={c.href}
                aria-current={on ? "page" : undefined}
                className={`flex items-center gap-2.5 whitespace-nowrap rounded-pill border px-3.5 py-2 text-sm font-bold transition-colors md:rounded-bb-sm md:border-transparent ${
                  on ? "border-ink bg-ink text-on-dark" : "border-line bg-card text-ink hover:bg-surface-tint md:bg-transparent"
                }`}
              >
                {c.icon && <CategoryIcon name={c.icon} className="hidden size-4 md:block" />}
                {c.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
