export type ListingKind = "sale" | "barter";

export type Listing = {
  id: string;
  title: string;
  priceNgn: number;
  kind: ListingKind;
  category: string;
  // barter listings say what the owner would accept in return
  wants?: string;
  description?: string;
  sellerName?: string;
  sellerInitials?: string;
  condition?: "Brand New" | "Fairly Used" | "Refurbished";
  timeOfUsage?: string;
  city?: string;
  image?: string;
  // what the photo actually shows, used as alt text
  imageAlt?: string;
  // CSS object-position when the subject sits off centre
  imageFocus?: string;
  images?: string[];
};

// The one interface every data source implements. Seed data implements it
// today; a real backend replaces the implementation, not the callers.
export interface ListingSource {
  list(filter?: { kind?: ListingKind; category?: string; query?: string }): Promise<Listing[]>;
  get(id: string): Promise<Listing | undefined>;
}
