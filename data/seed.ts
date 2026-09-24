import type { Listing, ListingSource } from "./types";

// PLACEHOLDER DATA. Titles echo real live listings; barter-tagged rows are
// invented so the For Barter view has something to show (the live site has none).
export const seedListings: Listing[] = [
  { id: "1", title: "Modern Security Door", priceNgn: 100000, kind: "sale", category: "Tools & Equipments" },
  { id: "2", title: "3-Piece Luxury Gold Chafing Dish Set", priceNgn: 120000, kind: "sale", category: "Hospitality" },
  { id: "3", title: "Native wears and palms", priceNgn: 60, kind: "sale", category: "Clothing & Accessories" },
  { id: "4", title: "Building Materials: Doors, Zinc, Nails & More", priceNgn: 10000, kind: "sale", category: "Tools & Equipments" },
  { id: "5", title: "Hyundai Sonata, clean", priceNgn: 4200000, kind: "barter", category: "AutoMobile", wants: "A smaller car plus cash difference" },
  { id: "6", title: "Leather Slippers, size 43", priceNgn: 18000, kind: "barter", category: "Clothing & Accessories", wants: "Sneakers, size 43" },
  { id: "7", title: "Three-seater Sofa", priceNgn: 250000, kind: "barter", category: "Furniture", wants: "A dining set" },
  { id: "8", title: "Brown Leather Lace-ups", priceNgn: 22000, kind: "sale", category: "Clothing & Accessories" },
];

export const seedSource: ListingSource = {
  async list(filter) {
    return seedListings.filter(
      (l) =>
        (!filter?.kind || l.kind === filter.kind) &&
        (!filter?.category || l.category === filter.category),
    );
  },
  async get(id) {
    return seedListings.find((l) => l.id === id);
  },
};
