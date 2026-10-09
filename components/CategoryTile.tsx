import Link from "next/link";
import { type Category, type CategoryIcon as IconName, categoryPath } from "@/data/categories";
import { CategoryIcon } from "./CategoryIcon";

type Props = { category: Category } | { trade: { name: string; href: string; icon: IconName } };

// Icon in a soft disc, name under it. The Trade tile is the one dark disc: it starts a listing.
export function CategoryTile(props: Props) {
  const trade = "trade" in props;
  const name = trade ? props.trade.name : props.category.name;
  const href = trade ? props.trade.href : categoryPath(props.category);
  const icon = trade ? props.trade.icon : props.category.icon;
  return (
    <Link
      href={href}
      aria-label={trade ? "Trade: log in to list an item" : undefined}
      className="group flex flex-col items-center gap-3 rounded-bb px-2 py-4 text-center transition-colors hover:bg-card"
    >
      <span
        className={`grid size-16 place-items-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-bb group-hover:-translate-y-1 sm:size-[4.5rem] ${
          trade
            ? "border-ink bg-ink text-on-dark"
            : "border-line bg-card text-ink group-hover:border-ink"
        }`}
      >
        <CategoryIcon name={icon} className="size-7" />
      </span>
      <span className="text-sm font-bold leading-snug text-ink">{name}</span>
    </Link>
  );
}
