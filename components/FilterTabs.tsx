import Link from "next/link";
import type { ListingKind } from "@/data/types";

const tabs: { key: ListingKind | "all"; label: string }[] = [
  { key: "all", label: "All Items" },
  { key: "barter", label: "For Barter" },
  { key: "sale", label: "For Sale" },
];

export function FilterTabs({
  active = "all",
  basePath = "",
}: {
  active?: ListingKind | "all";
  basePath?: string;
}) {
  return (
    <div role="tablist" aria-label="Filter listings" className="inline-flex rounded-bb border border-line bg-card p-1 gap-1">
      {tabs.map((t) => {
        const isSelected = t.key === active;
        const targetHref = t.key === "all" ? (basePath || "?") : `${basePath}?filter=${t.key}`;
        return (
          <Link
            key={t.key}
            href={targetHref}
            role="tab"
            aria-selected={isSelected}
            className={`px-4 py-1.5 rounded-bb text-sm font-bold transition-colors ${
              isSelected ? "bg-accent text-white shadow-sm" : "text-ink hover:text-accent"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
