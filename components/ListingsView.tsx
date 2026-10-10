import Link from "next/link";
import { Search } from "lucide-react";
import type { Listing, ListingKind } from "@/data/types";
import { CategoryRail } from "./CategoryRail";
import { EmptyState } from "./EmptyState";
import { FilterTabs } from "./FilterTabs";
import { ListingCard } from "./ListingCard";

// Explore and category pages share one layout: breadcrumb, (explore only) the frozen full-width
// search bar, title with a count, the All / For Barter / For Sale tabs, the rail and the grid.
export function ListingsView({
  crumbs,
  title,
  listings,
  activeTab,
  basePath,
  activeSlug,
  search,
  empty,
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  listings: Listing[];
  activeTab: ListingKind | "all";
  basePath: string;
  activeSlug?: string;
  search?: { q?: string; filter?: string };
  empty: { title: string; message: string };
}) {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-(--bb-section-y) pt-8 sm:px-6 sm:pt-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <ol className="flex flex-wrap items-center gap-2">
          {crumbs.map((c, n) => (
            <li key={c.label} className="flex items-center gap-2">
              {n > 0 && <span aria-hidden>/</span>}
              {c.href ? (
                <Link href={c.href} className="font-bold underline-offset-4 hover:text-ink hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-bold text-ink">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {search && (
        <form action="/explore" method="GET" role="search" className="mb-10">
          <label htmlFor="explore-q" className="sr-only">Search for items</label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 sm:left-5 -translate-y-1/2 text-ink-soft" />
            <input
              id="explore-q"
              type="search"
              name="q"
              defaultValue={search.q ?? ""}
              placeholder="Search for items here"
              className="min-h-14 w-full rounded-pill border border-line-strong bg-card pl-12 pr-26 text-base sm:min-h-16 sm:pl-14 sm:pr-32 sm:text-lg text-ink shadow-bb placeholder:text-ink-soft focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent-ink/30"
            />
            {search.filter && <input type="hidden" name="filter" value={search.filter} />}
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 min-h-11 -translate-y-1/2 rounded-pill bg-ink px-4 text-sm sm:right-2 sm:min-h-12 sm:px-6 font-bold text-on-dark transition-colors hover:bg-[color-mix(in_srgb,var(--bb-ink)_86%,white)]"
            >
              Search
            </button>
          </div>
        </form>
      )}

      <div className="mb-8 flex flex-col gap-5 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 data-reveal="lines" className="font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em] text-ink">
            {title}
          </h1>
          <p className="mt-2 text-ink-soft" aria-live="polite">
            {listings.length} {listings.length === 1 ? "item" : "items"}
          </p>
        </div>
        <FilterTabs active={activeTab} basePath={basePath} />
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-start">
        <CategoryRail activeSlug={activeSlug} />
        <section aria-label="Listings" className="min-w-0 grow">
          {listings.length === 0 ? (
            <EmptyState title={empty.title} message={empty.message} />
          ) : (
            <div key={`${activeTab}-${activeSlug}-${search?.q ?? ""}`} data-reveal="stagger" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {listings.map((l) => (
                <ListingCard key={l.id} listing={l} sizes="(min-width: 1024px) 290px, 50vw" />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
