import Link from "next/link";
import { categories, categoryPath } from "@/data/categories";

export function CategoryRail({ activeSlug }: { activeSlug?: string }) {
  return (
    <aside className="w-full md:w-60 shrink-0">
      <div className="bg-card border border-line rounded-bb p-4 sticky top-6">
        <h3 className="text-xs font-black uppercase tracking-wider text-ink-soft mb-3">
          Categories
        </h3>
        <ul className="space-y-1 text-sm">
          <li>
            <Link
              href="/explore"
              className={`block px-3 py-1.5 rounded-bb font-medium transition-colors ${
                !activeSlug
                  ? "bg-accent-tint text-accent font-bold"
                  : "text-ink hover:bg-surface-tint"
              }`}
            >
              All Categories
            </Link>
          </li>
          {categories.map((c) => {
            const isActive = c.slug.toLowerCase() === activeSlug?.toLowerCase();
            return (
              <li key={c.slug}>
                <Link
                  href={categoryPath(c)}
                  className={`block px-3 py-1.5 rounded-bb font-medium transition-colors ${
                    isActive
                      ? "bg-accent-tint text-accent font-bold"
                      : "text-ink hover:bg-surface-tint"
                  }`}
                >
                  {c.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
