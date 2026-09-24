import type { ListingKind } from "@/data/types";

const tabs: { key: ListingKind | "all"; label: string }[] = [
  { key: "all", label: "All Items" },
  { key: "barter", label: "For Barter" },
  { key: "sale", label: "For Sale" },
];

export function FilterTabs({ active }: { active: ListingKind | "all" }) {
  return (
    <div role="tablist" className="inline-flex rounded-bb border border-line bg-card p-1 gap-1">
      {tabs.map((t) => (
        <span
          key={t.key}
          role="tab"
          aria-selected={t.key === active}
          className={`px-4 py-1.5 rounded-bb text-sm font-bold ${t.key === active ? "bg-accent text-white" : "text-ink"}`}
        >
          {t.label}
        </span>
      ))}
    </div>
  );
}
