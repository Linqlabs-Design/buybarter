import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, MapPin, Tag } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ItemGallery } from "@/components/ItemGallery";
import { KindTag } from "@/components/KindTag";
import { ListingCard } from "@/components/ListingCard";
import { ListingDetailActions } from "@/components/ListingDetailActions";
import { Ngn } from "@/components/Ngn";
import { ShareButton } from "@/components/ShareButton";
import { TradeAction } from "@/components/TradeAction";
import { pathForCategoryName } from "@/data/categories";
import { seedListings, seedSource } from "@/data/seed";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return seedListings.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: Props) {
  const l = await seedSource.get((await params).id);
  return { title: l ? `${l.title} | BuyBarter` : "BuyBarter" };
}

// Section order is frozen (frozen-ux-spec.md section 3, Item detail): seller row, gallery, title and
// Share, price, description, the 2x2 detail grid, the three buttons, similar items.
export default async function ItemDetailPage({ params }: Props) {
  const listing = await seedSource.get((await params).id);
  if (!listing) notFound();

  const similar = (await seedSource.list({ category: listing.category })).filter((l) => l.id !== listing.id).slice(0, 4);
  const seller = listing.sellerName ?? "Seller";
  const initials = listing.sellerInitials ?? seller.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const catHref = pathForCategoryName(listing.category);
  const details = [
    { icon: Tag, label: "Category", value: <Link href={catHref} className="underline underline-offset-4 hover:text-accent-ink">{listing.category}</Link> },
    { icon: BadgeCheck, label: "Condition", value: listing.condition ?? "Not stated" },
    { icon: Clock, label: "Time of Usage", value: listing.timeOfUsage ?? "Not stated" },
    { icon: MapPin, label: "City", value: listing.city ?? "Not stated" },
  ];

  return (
    <>
      <Header />
      <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-(--bb-section-y) pt-8 sm:px-6 sm:pt-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="font-bold hover:text-ink">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/explore" className="font-bold hover:text-ink">Explore</Link></li>
            <li aria-hidden>/</li>
            <li><Link href={catHref} className="font-bold hover:text-ink">{listing.category}</Link></li>
          </ol>
        </nav>

        <div className="mb-6 flex items-center justify-between gap-4 rounded-bb border border-line bg-card p-3 pr-4 shadow-bb">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-ink font-display text-sm font-bold text-on-dark">{initials}</span>
            <div>
              <p className="font-bold text-ink">{seller}</p>
              <p className="text-xs text-ink-soft">Seller</p>
            </div>
          </div>
          <KindTag kind={listing.kind} />
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-[calc(var(--bb-header-h)+24px)]">
              <ItemGallery images={listing.images ?? [listing.image!]} alt={listing.imageAlt ?? listing.title} focus={listing.imageFocus} />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <h1 data-reveal="lines" className="font-display text-[clamp(1.9rem,1.4rem+1.8vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                {listing.title}
              </h1>
              <ShareButton title={listing.title} />
            </div>
            <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink">
              <Ngn value={listing.priceNgn} />
            </p>

            {listing.kind === "barter" && (
              <div className="mt-6 rounded-bb border border-line bg-surface-tint p-5">
                {listing.wants && (
                  <>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">The owner is looking for</p>
                    <p className="mt-1 font-bold text-ink">{listing.wants}</p>
                  </>
                )}
                <div className="mt-4">
                  <TradeAction listingId={listing.id} wants={listing.wants} sellerName={seller} look="detail" />
                </div>
              </div>
            )}

            <div className="mt-8 border-t border-line pt-6">
              <h2 className="font-display text-lg font-bold tracking-tight text-ink">Item Description</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{listing.description}</p>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-3">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-bb border border-line bg-card p-4">
                  <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-ink-soft">
                    <Icon aria-hidden className="size-4" /> {label}
                  </dt>
                  <dd className="mt-1.5 font-bold text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <ListingDetailActions sellerName={seller} city={listing.city} />
            </div>
          </div>
        </div>

        <section className="mt-(--bb-section-y)">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 data-reveal="lines" className="font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em] text-ink">
              Similar Items in the same category
            </h2>
            <Link href={catHref} className="inline-flex shrink-0 items-center gap-1.5 font-bold text-ink underline-offset-4 hover:underline">
              View All <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          {similar.length ? (
            <div data-reveal="stagger" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {similar.map((l) => (
                <ListingCard key={l.id} listing={l} />
              ))}
            </div>
          ) : (
            <p className="rounded-bb border border-dashed border-line-strong bg-card p-6 text-ink-soft">
              No other items in {listing.category} yet.
            </p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
