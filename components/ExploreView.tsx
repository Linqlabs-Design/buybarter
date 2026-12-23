import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ListingsView } from "@/components/ListingsView";
import { seedSource } from "@/data/seed";
import type { ListingKind } from "@/data/types";

// Shared by the ready-made pages (all, barter, sale) and the search page, the only one drawn on request.
export async function ExploreView({ q, filter }: { q?: string; filter?: string }) {
  const activeTab: ListingKind | "all" = filter === "barter" || filter === "sale" ? filter : "all";
  const allListings = await seedSource.list({ query: q });
  const listings = activeTab === "all" ? allListings : allListings.filter((l) => l.kind === activeTab);
  return (
    <>
      <Header />
      <ListingsView
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore" }]}
        title={q ? `Results for “${q}”` : "Explore"}
        listings={listings}
        allListings={allListings}
        activeTab={activeTab}
        basePath={q ? `/explore?q=${encodeURIComponent(q)}` : "/explore"}
        search={{ q, filter }}
        empty={{
          title: "No items found",
          message: q
            ? `No listings matched “${q}”. Check the spelling, clear the filter or browse a category.`
            : "No listings in this view yet. Try another filter or check back later for new items.",
        }}
      />
      <Footer />
    </>
  );
}
