"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { ListingKind } from "@/data/types";

// Frozen labels: All Items / For Barter / For Sale. Each is a link, so the filter is shareable.
const tabs: { key: ListingKind | "all"; label: string }[] = [
  { key: "all", label: "All Items" },
  { key: "barter", label: "For Barter" },
  { key: "sale", label: "For Sale" },
];

export function FilterTabs({
  active = "all",
  basePath = "",
  onSelect,
}: {
  active?: ListingKind | "all";
  basePath?: string;
  onSelect?: (tab: ListingKind | "all", href: string) => void;
}) {
  const [current, setCurrent] = useState<ListingKind | "all">(active);
  useEffect(() => {
    setCurrent(active);
  }, [active]);

  const join = (k: string) => {
    if (k === "all") return basePath || "?";
    return `${basePath}${basePath.includes("?") ? "&" : "?"}filter=${k}`;
  };

  const activeIndex = Math.max(0, tabs.findIndex((t) => t.key === current));

  return (
    <div
      role="tablist"
      aria-label="Filter listings"
      className="relative isolate inline-grid w-full grid-cols-3 rounded-pill border border-line bg-card p-1 shadow-bb md:w-auto"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1 left-1 z-0 w-[calc((100%-0.5rem)/3)] rounded-pill bg-ink transition-transform duration-300 ease-(--bb-ease-out) will-change-transform"
        style={{ transform: `translate3d(${activeIndex * 100}%, 0, 0)` }}
      />
      {tabs.map((t) => {
        const on = t.key === current;
        const href = join(t.key);
        return (
          <Link
            key={t.key}
            href={href}
            role="tab"
            aria-selected={on}
            scroll={false}
            onClick={(e) => {
              if (
                onSelect &&
                e.button === 0 &&
                !e.metaKey &&
                !e.ctrlKey &&
                !e.shiftKey &&
                !e.altKey
              ) {
                e.preventDefault();
                setCurrent(t.key);
                onSelect(t.key, href);
              } else {
                setCurrent(t.key);
              }
            }}
            className={`relative z-10 inline-flex items-center justify-center whitespace-nowrap rounded-pill px-4 py-2 text-center text-sm font-bold transition-colors duration-300 ease-(--bb-ease-out) ${
              on ? "text-on-dark" : "text-ink-soft hover:text-ink"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
