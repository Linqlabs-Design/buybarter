// Single source for the category taxonomy. Pages and the design system read
// this list; nothing hardcodes a category. 16 categories as rendered on the
// live homepage on 2026-09-15 (the spec counted 17), plus the Trade tile.
export type Category = { slug: string; name: string };

export const categories: Category[] = [
  { slug: "Baby", name: "Baby" },
  { slug: "Beauty", name: "Beauty" },
  { slug: "Clothing & Accessories", name: "Clothing & Accessories" },
  { slug: "Consumables", name: "Consumables" },
  { slug: "Electronics", name: "Electronics" },
  { slug: "Furniture", name: "Furniture" },
  { slug: "Office", name: "Office" },
  { slug: "Sports & Outdoors", name: "Sports & Outdoors" },
  { slug: "Tools & Equipments", name: "Tools & Equipments" },
  { slug: "Video Games", name: "Video Games" },
  { slug: "Phones & Gadgets", name: "Phones & Gadgets" },
  { slug: "Agriculture", name: "Agriculture" },
  { slug: "Hospitality", name: "Hospitality" },
  { slug: "AutoMobile", name: "AutoMobile" },
  { slug: "Services", name: "Services" },
  { slug: "Real Estate", name: "Real Estate" },
];

export const categoryPath = (c: Category) => `/category/${encodeURIComponent(c.slug)}`;
