import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/data/types";
import { KindTag } from "./KindTag";
import { Ngn } from "./Ngn";
import { TradeAction } from "./TradeAction";

// The one card used on home, explore, category, item and the design system: a 4:5 photo with the
// trade/sale tag, then category and city, title, one real price, what a barter owner wants.
// It tilts toward the cursor (data-tilt) on fine pointers.
export function ListingCard({ listing, sizes = "(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw" }: { listing: Listing; sizes?: string }) {
  const barter = listing.kind === "barter";
  const href = `/item/${listing.id}`;
  return (
    <article
      data-tilt
      className="group relative flex h-full flex-col overflow-clip rounded-bb border border-line bg-card shadow-bb transition-shadow duration-300 hover:shadow-bb-lg"
    >
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[4/5] overflow-clip bg-surface-tint">
        {listing.image && (
          <Image
            src={listing.image}
            alt={listing.imageAlt ?? listing.title}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-bb group-hover:scale-[1.04]"
            style={{ objectPosition: listing.imageFocus ?? "50% 50%" }}
          />
        )}
        <KindTag kind={listing.kind} className="absolute left-3 top-3 shadow-bb" />
      </Link>
      <div className="flex grow flex-col gap-1.5 p-4">
        <p className="truncate text-xs font-bold text-ink-soft">
          {listing.category}
          {listing.city && <span> · {listing.city}</span>}
        </p>
        <h3 className="text-[0.95rem] font-bold leading-snug text-ink">
          <Link href={href} className="line-clamp-2 underline-offset-4 hover:underline">
            {listing.title}
          </Link>
        </h3>
        <p className="mt-0.5 text-lg font-black text-ink">
          <Ngn value={listing.priceNgn} />
        </p>
        {barter && listing.wants && (
          <p className="line-clamp-2 text-xs leading-relaxed text-ink-soft">
            <b className="text-ink">Wants:</b> {listing.wants}
          </p>
        )}
        {barter && (
          <div className="mt-auto pt-3">
            <TradeAction listingId={listing.id} wants={listing.wants} sellerName={listing.sellerName} />
          </div>
        )}
      </div>
    </article>
  );
}
