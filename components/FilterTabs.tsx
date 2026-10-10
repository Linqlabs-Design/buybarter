import Link from "next/link";
import type { ListingKind } from "@/data/types";

// Frozen labels: All Items / For Barter / For Sale. Each is a link, so the filter is shareable.
const tabs: { key: ListingKind | "all"; label: string }[] = [
  { key: "all", label: "All Items" },
  { key: "barter", label: "For Barter" },
  { key: "sale", label: "For Sale" },
];

export function FilterTabs({ active = "all", basePath = "" }: { active?: ListingKind | "all"; basePath?: string }) {
  const join = (k: string) => {
    if (k === "all") return basePath || "?";
    return `${basePath}${basePath.includes("?") ? "&" : "?"}filter=${k}`;
  };
  return (
    <div role="tablist" aria-label="Filter listings" className="inline-flex rounded-pill border border-line bg-card p-1 shadow-bb">
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <Link
            key={t.key}
            href={join(t.key)}
            role="tab"
            aria-selected={on}
            scroll={false}
            className={`rounded-pill px-4 py-2 text-sm font-bold transition-colors ${
              on ? "bg-ink text-on-dark" : "text-ink-soft hover:text-ink"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
