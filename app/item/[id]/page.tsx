import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Ngn } from "@/components/Ngn";
import { ListingCard } from "@/components/ListingCard";
import { ListingTradeAction } from "@/components/ListingTradeAction";
import { ListingDetailActions } from "@/components/ListingDetailActions";
import { seedListings, seedSource } from "@/data/seed";
import { categoryPath } from "@/data/categories";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return seedListings.map((l) => ({ id: l.id }));
}

export default async function ItemDetailPage({ params }: Props) {
  const { id } = await params;
  const listing = await seedSource.get(id);

  if (!listing) {
    notFound();
  }

  // Similar items in the same category (excluding current item)
  const categoryItems = (await seedSource.list({ category: listing.category }))
    .filter((l) => l.id !== listing.id)
    .slice(0, 4);

  const sellerName = listing.sellerName || "Taiwo Aloba";
  const sellerInitials =
    listing.sellerInitials ||
    sellerName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-ink-soft mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span>/</span>
          <Link href="/explore" className="hover:text-accent">Catalog</Link>
          <span>/</span>
          <Link href={categoryPath({ slug: listing.category, name: listing.category })} className="hover:text-accent">
            {listing.category}
          </Link>
          <span>/</span>
          <span className="text-ink font-semibold truncate max-w-xs">{listing.title}</span>
        </nav>

        {/* 1. Seller Identity Row */}
        <div className="flex items-center justify-between pb-4 border-b border-line mb-6">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-accent text-white font-bold grid place-items-center text-sm shadow-sm">
              {sellerInitials}
            </div>
            <div>
              <p className="text-sm font-bold text-ink">{sellerName}</p>
              <p className="text-xs text-ink-soft">Verified Marketplace Seller</p>
            </div>
          </div>
          <span
            className={`px-3 py-1 rounded-bb text-xs font-black uppercase tracking-wider ${
              listing.kind === "barter"
                ? "bg-accent text-white"
                : "bg-surface-tint border border-line text-ink-soft"
            }`}
          >
            {listing.kind === "barter" ? "For Barter" : "For Sale"}
          </span>
        </div>

        {/* Two-column layout: Gallery Left, Details Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start pb-12 border-b border-line">
          {/* 2. Image Gallery (Main Image + Thumbnail Strip) */}
          <div className="space-y-4">
            <div className="aspect-square bg-accent-tint border border-line rounded-bb grid place-items-center shadow-bb relative overflow-hidden">
              {listing.image ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-center p-6 text-accent/40 text-lg font-bold">
                  {listing.title} Photo
                </span>
              )}
            </div>
            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className={`aspect-square bg-surface-tint border rounded-bb grid place-items-center text-xs text-ink-soft cursor-pointer hover:border-accent transition-colors ${
                    idx === 1 ? "border-accent ring-1 ring-accent" : "border-line"
                  }`}
                >
                  View {idx}
                </div>
              ))}
            </div>
          </div>

          {/* Details Column */}
          <div className="space-y-6">
            <div>
              {/* 3. Title + Share button */}
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-2xl sm:text-3xl font-black text-ink leading-tight">
                  {listing.title}
                </h1>
                <button
                  type="button"
                  title="Share item"
                  className="shrink-0 p-2 border border-line rounded-bb text-xs font-bold hover:border-accent text-ink transition-colors cursor-pointer"
                >
                  Share ↗
                </button>
              </div>

              {/* 4. Price */}
              <p className="text-3xl font-black text-accent mt-3">
                <Ngn value={listing.priceNgn} />
              </p>
            </div>

            {/* Trade Action Affordance (supports off, visual, real) */}
            <ListingTradeAction listingId={listing.id} wants={listing.wants} />

            {/* 5. Item Description */}
            <div className="space-y-2 pt-2 border-t border-line">
              <h3 className="text-sm font-bold uppercase tracking-wider text-ink-soft">
                Item Description
              </h3>
              <p className="text-sm text-ink leading-relaxed">
                {listing.description ||
                  "Detailed description of this marketplace item. Inspected by seller, available for immediate pickup or delivery arrangement."}
              </p>
            </div>

            {/* 6. 2x2 Detail Grid per Frozen UX Spec: Category, Condition, Time of Usage, City */}
            <div className="space-y-2 pt-2 border-t border-line">
              <h3 className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-3">
                Specifications
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-card border border-line rounded-bb p-3">
                  <span className="text-xs text-ink-soft block font-medium">Category</span>
                  <span className="font-bold text-ink">{listing.category}</span>
                </div>
                <div className="bg-card border border-line rounded-bb p-3">
                  <span className="text-xs text-ink-soft block font-medium">Condition</span>
                  <span className="font-bold text-ink">{listing.condition || "Fairly Used"}</span>
                </div>
                <div className="bg-card border border-line rounded-bb p-3">
                  <span className="text-xs text-ink-soft block font-medium">Time of Usage</span>
                  <span className="font-bold text-ink">{listing.timeOfUsage || "6 months"}</span>
                </div>
                <div className="bg-card border border-line rounded-bb p-3">
                  <span className="text-xs text-ink-soft block font-medium">City</span>
                  <span className="font-bold text-ink">{listing.city || "Lagos (Ikeja)"}</span>
                </div>
              </div>
            </div>

            {/* 7. Three buttons per Frozen UX Spec: Show Account, Rate & Review, Show Contact Info */}
            <ListingDetailActions sellerName={sellerName} city={listing.city} />
          </div>
        </div>

        {/* 8. Similar Items in the same category */}
        {categoryItems.length > 0 && (
          <section className="pt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-ink">
                Similar Items in the same category
              </h2>
              <Link
                href={categoryPath({ slug: listing.category, name: listing.category })}
                className="text-sm font-bold text-accent hover:underline"
              >
                View All &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {categoryItems.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
