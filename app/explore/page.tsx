import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ListingCard } from "@/components/ListingCard";
import { FilterTabs } from "@/components/FilterTabs";
import { EmptyState } from "@/components/EmptyState";
import { CategoryRail } from "@/components/CategoryRail";
import { seedSource } from "@/data/seed";
import type { ListingKind } from "@/data/types";

type Props = {
  searchParams: Promise<{ q?: string; filter?: string }>;
};

export default async function ExplorePage({ searchParams }: Props) {
  const { q, filter } = await searchParams;
  const activeTab: ListingKind | "all" =
    filter === "barter" || filter === "sale" ? filter : "all";
  const kindFilter = activeTab === "all" ? undefined : activeTab;

  const listings = await seedSource.list({
    query: q,
    kind: kindFilter,
  });

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-ink-soft mb-4 flex items-center gap-2">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span>/</span>
          <span className="text-ink font-semibold">Explore</span>
          {q && (
            <>
              <span>/</span>
              <span className="text-ink-soft">Search: &ldquo;{q}&rdquo;</span>
            </>
          )}
        </nav>

        {/* Full-width Search Bar per Frozen UX Spec */}
        <section className="mb-8">
          <form action="/explore" method="GET" className="w-full">
            <div className="relative flex items-center">
              <input
                type="search"
                name="q"
                defaultValue={q || ""}
                placeholder="Search for items here"
                className="w-full bg-card border border-line rounded-bb px-5 py-3.5 text-base text-ink placeholder:text-ink-soft focus:outline-accent shadow-bb"
              />
              <button
                type="submit"
                className="absolute right-3 bg-accent text-white px-4 py-1.5 rounded-bb text-sm font-bold hover:opacity-90 transition-opacity"
              >
                Search
              </button>
            </div>
            {filter && <input type="hidden" name="filter" value={filter} />}
          </form>
        </section>

        {/* Heading & Filter Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line mb-8">
          <div>
            <h1 className="text-3xl font-black text-ink">
              {q ? `Search results for "${q}"` : "All Marketplace Listings"}
            </h1>
            <p className="text-sm text-ink-soft mt-1">
              {listings.length} {listings.length === 1 ? "result" : "results"} found
            </p>
          </div>
          <FilterTabs
            active={activeTab}
            basePath={`/explore${q ? `?q=${encodeURIComponent(q)}` : ""}`}
          />
        </div>

        {/* Content with Category Rail */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <CategoryRail />

          <section className="grow w-full">
            {listings.length === 0 ? (
              <EmptyState
                title="No items found"
                message={
                  q
                    ? `No listings matched "${q}". Try checking your spelling, removing filters, or browsing other categories.`
                    : "No listings are currently available in this view."
                }
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {listings.map((l) => (
                  <ListingCard key={l.id} listing={l} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
