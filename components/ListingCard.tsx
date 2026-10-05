import Link from "next/link";
import type { Listing } from "@/data/types";
import { Ngn } from "./Ngn";
import { TradeButton } from "./TradeButton";

export function ListingCard({ listing }: { listing: Listing }) {
  const barter = listing.kind === "barter";
  return (
    <article className="bg-card rounded-bb shadow-bb overflow-hidden flex flex-col group transition-shadow hover:shadow-md">
      <Link href={`/item/${listing.id}`} className="block relative aspect-square bg-accent-tint overflow-hidden">
        {listing.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={listing.image}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full grid place-items-center text-accent/40 text-sm font-semibold group-hover:scale-105 transition-transform duration-300">
            photo
          </div>
        )}
        <span
          className={`absolute top-2 right-2 rounded-bb text-xs font-bold px-2.5 py-0.5 shadow-sm ${
            barter
              ? "bg-accent text-white"
              : "bg-surface-tint border border-line text-ink-soft"
          }`}
        >
          {barter ? "For Barter" : "For Sale"}
        </span>
      </Link>
      <div className="p-4 flex flex-col gap-2 grow">
        <Link href={`/item/${listing.id}`} className="hover:text-accent transition-colors">
          <h3 className="text-base font-semibold leading-snug line-clamp-2 text-ink">{listing.title}</h3>
        </Link>
        <p className="text-sm font-bold text-ink"><Ngn value={listing.priceNgn} /></p>
        {barter && listing.wants && (
          <p className="text-xs text-ink-soft line-clamp-1">
            <span className="font-semibold text-accent">Wants:</span> {listing.wants}
          </p>
        )}
        <div className="mt-auto pt-2">
          {barter && <TradeButton wants={listing.wants} />}
        </div>
      </div>
    </article>
  );
}
