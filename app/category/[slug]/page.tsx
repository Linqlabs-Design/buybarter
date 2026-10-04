import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ListingCard } from "@/components/ListingCard";
import { FilterTabs } from "@/components/FilterTabs";
import { EmptyState } from "@/components/EmptyState";
import { CategoryRail } from "@/components/CategoryRail";
import { categories, categoryPath } from "@/data/categories";
import { seedSource } from "@/data/seed";
import type { ListingKind } from "@/data/types";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ filter?: string }>;
};

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: encodeURIComponent(c.slug) }));
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const category = categories.find(
    (c) => c.slug.toLowerCase() === decodedSlug.toLowerCase()
  );

  if (!category) {
    notFound();
  }

  const { filter } = await searchParams;
  const activeTab: ListingKind | "all" =
    filter === "barter" || filter === "sale" ? filter : "all";
  const kindFilter = activeTab === "all" ? undefined : activeTab;

  const listings = await seedSource.list({
    category: category.slug,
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
          <Link href="/explore" className="hover:text-accent">Categories</Link>
          <span>/</span>
          <span className="text-ink font-semibold">{category.name}</span>
        </nav>

        {/* Category Header & Filter Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line mb-8">
          <div>
            <h1 className="text-3xl font-black text-ink">{category.name}</h1>
            <p className="text-sm text-ink-soft mt-1">
              {listings.length} {listings.length === 1 ? "item" : "items"} available
            </p>
          </div>
          <FilterTabs active={activeTab} basePath={categoryPath(category)} />
        </div>

        {/* Faceted Layout */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <CategoryRail activeSlug={category.slug} />

          <section className="grow w-full">
            {listings.length === 0 ? (
              <EmptyState
                title={`No ${activeTab === "barter" ? "barter " : ""}products found`}
                message={`We couldn't find any ${
                  activeTab === "barter" ? "items for barter" : "products"
                } in ${category.name}. Try switching filter or exploring other categories.`}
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
