import type { Listing } from "@/data/types";
import { formatNgn } from "@/lib/config";
import { TradeButton } from "./TradeButton";

export function ListingCard({ listing }: { listing: Listing }) {
  const barter = listing.kind === "barter";
  return (
    <article className="bg-card rounded-bb shadow-bb overflow-hidden flex flex-col">
      <div className="relative aspect-square bg-accent-tint grid place-items-center text-accent/40 text-sm">
        photo
        <span className="absolute top-2 right-2 rounded-bb bg-accent text-white text-xs font-bold px-2 py-0.5">
          {barter ? "Barter" : "Sale"}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2 grow">
        <h3 className="text-base leading-snug line-clamp-2">{listing.title}</h3>
        <p className="text-sm text-ink-soft">{formatNgn(listing.priceNgn)}</p>
        {barter && listing.wants && <p className="text-xs text-ink-soft">Wants: {listing.wants}</p>}
        <div className="mt-auto pt-2">{barter && <TradeButton wants={listing.wants} />}</div>
      </div>
    </article>
  );
}
