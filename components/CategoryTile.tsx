import Link from "next/link";
import { type Category, categoryPath } from "@/data/categories";

export function CategoryTile({ category }: { category: Category }) {
  return (
    <Link href={categoryPath(category)} className="flex flex-col items-center gap-3 text-center text-sm group">
      <span className="h-20 w-20 rounded-full bg-accent-tint grid place-items-center text-accent text-2xl font-black group-hover:scale-105 transition-transform">
        {category.name[0]}
      </span>
      <span>{category.name}</span>
    </Link>
  );
}
