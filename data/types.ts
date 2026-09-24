export type ListingKind = "sale" | "barter";

export type Listing = {
  id: string;
  title: string;
  priceNgn: number;
  kind: ListingKind;
  category: string;
  // barter listings say what the owner would accept in return
  wants?: string;
};

// The one interface every data source implements. Seed data implements it
// today; a real backend replaces the implementation, not the callers.
export interface ListingSource {
  list(filter?: { kind?: ListingKind; category?: string }): Promise<Listing[]>;
  get(id: string): Promise<Listing | undefined>;
}
