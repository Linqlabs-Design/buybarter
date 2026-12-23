import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ListingsView } from "@/components/ListingsView";
import { categories, categoryBySlug, categoryPath } from "@/data/categories";
import { seedSource } from "@/data/seed";
import type { ListingKind } from "@/data/types";

// Every page here is built ahead of time. `?filter=barter` is sent to ./[filter] by next.config.ts, so the server
// never has to draw a list while someone waits.
type Props = { params: Promise<{ slug: string; filter?: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const c = categoryBySlug((await params).slug);
  return { title: c ? `${c.name} | BuyBarter` : "BuyBarter" };
}

export default async function CategoryPage({ params }: Props) {
  const { slug, filter } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();
  const activeTab: ListingKind | "all" = filter === "barter" || filter === "sale" ? filter : "all";
  const allListings = await seedSource.list({ category: category.name });
  const listings = activeTab === "all" ? allListings : allListings.filter((l) => l.kind === activeTab);
  return (
    <>
      <Header />
      <ListingsView
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore", href: "/explore" }, { label: category.name }]}
        title={`${category.name} Items`}
        listings={listings}
        allListings={allListings}
        activeTab={activeTab}
        basePath={categoryPath(category)}
        activeSlug={category.slug}
        empty={{
          title: "No products found",
          message: "We couldn't find any products in this category. Try exploring other categories or check back later for new items.",
        }}
      />
      <Footer />
    </>
  );
}
