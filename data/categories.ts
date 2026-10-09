// Single source for the category taxonomy. Pages and the design system read this list; nothing
// hardcodes a category. The 16 names are word for word from the live homepage capture
// (references/buybarter-live-2026-09-15.png). The spec's "17 categories" counts the Trade tile,
// which opens listing creation (logged-in only), so here it leads to log in.
export type CategoryIcon =
  | "baby" | "sparkles" | "shirt" | "basket" | "tv" | "sofa" | "briefcase" | "bike" | "wrench"
  | "gamepad" | "smartphone" | "sprout" | "bell" | "car" | "handshake" | "building" | "plus";

export type Category = { slug: string; name: string; icon: CategoryIcon };

export const categories: Category[] = [
  { slug: "baby", name: "Baby", icon: "baby" },
  { slug: "beauty", name: "Beauty", icon: "sparkles" },
  { slug: "clothing-accessories", name: "Clothing & Accessories", icon: "shirt" },
  { slug: "consumables", name: "Consumables", icon: "basket" },
  { slug: "electronics", name: "Electronics", icon: "tv" },
  { slug: "furniture", name: "Furniture", icon: "sofa" },
  { slug: "office", name: "Office", icon: "briefcase" },
  { slug: "sports-outdoors", name: "Sports & Outdoors", icon: "bike" },
  { slug: "tools-equipments", name: "Tools & Equipments", icon: "wrench" },
  { slug: "video-games", name: "Video Games", icon: "gamepad" },
  { slug: "phones-gadgets", name: "Phones & Gadgets", icon: "smartphone" },
  { slug: "agriculture", name: "Agriculture", icon: "sprout" },
  { slug: "hospitality", name: "Hospitality", icon: "bell" },
  { slug: "automobile", name: "AutoMobile", icon: "car" },
  { slug: "services", name: "Services", icon: "handshake" },
  { slug: "real-estate", name: "Real Estate", icon: "building" },
];

export const tradeTile = { name: "Trade", href: "/auth/login", icon: "plus" as CategoryIcon };

export const categoryPath = (c: Pick<Category, "slug">) => `/category/${c.slug}`;
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
// Listings store the display name; links always go through the slug.
export const categoryByName = (name: string) => categories.find((c) => c.name === name);
export const pathForCategoryName = (name: string) => {
  const c = categoryByName(name);
  return c ? categoryPath(c) : "/explore";
};
