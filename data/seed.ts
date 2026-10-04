import type { Listing, ListingSource } from "./types";

// PLACEHOLDER DATA. Titles echo real live listings; barter-tagged rows are
// included so the For Barter view has something to show (the live site had none).
export const seedListings: Listing[] = [
  {
    id: "1",
    title: "Modern Security Door with Multi-point Lock",
    priceNgn: 100000,
    kind: "sale",
    category: "Tools & Equipments",
    description: "Heavy duty steel security door with 12-bolt multi-point locking system. Waterproof, anti-rust coating, includes 5 master keys and frame.",
    sellerName: "Chinedu Okeke",
    sellerInitials: "CO",
    condition: "Brand New",
    timeOfUsage: "None",
    city: "Lagos (Alaba)",
  },
  {
    id: "2",
    title: "3-Piece Luxury Gold Chafing Dish Set",
    priceNgn: 120000,
    kind: "sale",
    category: "Hospitality",
    description: "Stainless steel chafing dishes with gold accents, tempered glass lids, and fuel holders. Perfect for catering, weddings, and parties.",
    sellerName: "Blessing Amadi",
    sellerInitials: "BA",
    condition: "Brand New",
    timeOfUsage: "None",
    city: "Abuja (Wuse)",
  },
  {
    id: "3",
    title: "Native wears and handmade leather palms",
    priceNgn: 45000,
    kind: "sale",
    category: "Clothing & Accessories",
    description: "Tailored senators style native wear paired with genuine cowhide leather palms. Breathable premium cotton blend.",
    sellerName: "Taiwo Aloba",
    sellerInitials: "TA",
    condition: "Brand New",
    timeOfUsage: "None",
    city: "Ibadan (Bodija)",
  },
  {
    id: "4",
    title: "Building Materials: Quality Wooden Doors, Zinc Sheets, Nails",
    priceNgn: 150000,
    kind: "sale",
    category: "Tools & Equipments",
    description: "Assorted building supplies left over from residential project. All in excellent condition, ready for pickup.",
    sellerName: "Emmanuel Bassey",
    sellerInitials: "EB",
    condition: "Fairly Used",
    timeOfUsage: "3 months stored",
    city: "Port Harcourt",
  },
  {
    id: "5",
    title: "Hyundai Sonata 2015, clean title, direct Tokunbo",
    priceNgn: 4200000,
    kind: "barter",
    category: "AutoMobile",
    wants: "A clean smaller compact car (e.g. Corolla or Civic) plus cash difference",
    description: "First body, chilling AC, smooth automatic transmission, reverse camera, leather interior, alloy wheels. Available for direct inspection.",
    sellerName: "Kunle Adeleke",
    sellerInitials: "KA",
    condition: "Fairly Used",
    timeOfUsage: "1 year in Nigeria",
    city: "Lagos (Ikeja)",
  },
  {
    id: "6",
    title: "Handcrafted Italian Leather Slippers, size 43",
    priceNgn: 18000,
    kind: "barter",
    category: "Clothing & Accessories",
    wants: "Clean running sneakers, size 43 (Nike or Adidas)",
    description: "Pure dark brown leather sandals with cushioned orthopedic soles. Never worn outdoors, wrong size purchased.",
    sellerName: "Femi Ojo",
    sellerInitials: "FO",
    condition: "Brand New",
    timeOfUsage: "None",
    city: "Lagos (Lekki)",
  },
  {
    id: "7",
    title: "Three-seater L-shaped Fabric Sofa with Pillows",
    priceNgn: 250000,
    kind: "barter",
    category: "Furniture",
    wants: "A solid wood 4-seater dining table and chairs set",
    description: "Deep grey stain-resistant woven fabric, sturdy hardwood frame, high density foam cushions. No tears or stains.",
    sellerName: "Grace Nnamdi",
    sellerInitials: "GN",
    condition: "Fairly Used",
    timeOfUsage: "8 months",
    city: "Abuja (Garki)",
  },
  {
    id: "8",
    title: "Oxford Brown Leather Lace-ups, Size 42",
    priceNgn: 22000,
    kind: "sale",
    category: "Clothing & Accessories",
    description: "Formal brogue detail dress shoes in rich tan brown. Non-slip rubber outsole, breathable leather lining.",
    sellerName: "Taiwo Aloba",
    sellerInitials: "TA",
    condition: "Brand New",
    timeOfUsage: "None",
    city: "Lagos (Surulere)",
  },
  {
    id: "9",
    title: "Apple iPhone 13 Pro 128GB Sierra Blue",
    priceNgn: 480000,
    kind: "barter",
    category: "Phones & Gadgets",
    wants: "M1 or M2 MacBook Air with at least 85% battery health",
    description: "Factory unlocked, Face ID active, True Tone functional, 87% battery health. Comes with original box and cable.",
    sellerName: "Dapo Williams",
    sellerInitials: "DW",
    condition: "Fairly Used",
    timeOfUsage: "1.5 years",
    city: "Lagos (Victoria Island)",
  },
  {
    id: "10",
    title: "Sony PlayStation 5 Console (Disc Edition) with 2 Controllers",
    priceNgn: 650000,
    kind: "sale",
    category: "Video Games",
    description: "Clean PS5 disc console with 2 DualSense controllers, charging dock, FIFA 24 and Spider-Man 2 discs.",
    sellerName: "Tunde Bakare",
    sellerInitials: "TB",
    condition: "Fairly Used",
    timeOfUsage: "6 months",
    city: "Lagos (Yaba)",
  },
];

export const seedSource: ListingSource = {
  async list(filter) {
    const q = filter?.query?.trim().toLowerCase();
    return seedListings.filter((l) => {
      if (filter?.kind && l.kind !== filter.kind) return false;
      if (filter?.category && l.category.toLowerCase() !== filter.category.toLowerCase()) return false;
      if (q) {
        const inTitle = l.title.toLowerCase().includes(q);
        const inDesc = l.description?.toLowerCase().includes(q);
        const inCat = l.category.toLowerCase().includes(q);
        const inWants = l.wants?.toLowerCase().includes(q);
        if (!inTitle && !inDesc && !inCat && !inWants) return false;
      }
      return true;
    });
  },
  async get(id) {
    return seedListings.find((l) => l.id === id);
  },
};
