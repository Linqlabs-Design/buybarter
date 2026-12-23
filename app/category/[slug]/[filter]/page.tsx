import { categories } from "@/data/categories";
import CategoryPage, { generateMetadata } from "../page";

export { generateMetadata };
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.flatMap((c) => ["barter", "sale"].map((filter) => ({ slug: c.slug, filter })));
}

export default CategoryPage;
