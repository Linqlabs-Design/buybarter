import type { ListingKind } from "@/data/types";

// The trade/sale tag: one of the two places orange is allowed (the other is the primary button).
export function KindTag({ kind, className = "" }: { kind: ListingKind; className?: string }) {
  return kind === "barter" ? (
    <span className={`inline-flex items-center gap-1.5 rounded-pill bg-accent px-2.5 py-1 text-[0.7rem] font-black uppercase tracking-[0.08em] text-on-accent ${className}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-on-accent" />
      For Barter
    </span>
  ) : (
    <span className={`inline-flex items-center gap-1.5 rounded-pill border border-line bg-card px-2.5 py-1 text-[0.7rem] font-black uppercase tracking-[0.08em] text-ink ${className}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-ink" />
      For Sale
    </span>
  );
}
