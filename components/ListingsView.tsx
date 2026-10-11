"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { Listing, ListingKind } from "@/data/types";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { CategoryRail } from "./CategoryRail";
import { EmptyState } from "./EmptyState";
import { FilterTabs } from "./FilterTabs";
import { ListingCard } from "./ListingCard";

// Explore and category pages share one layout: breadcrumb, (explore only) the frozen full-width
// search bar, title with a count, the All / For Barter / For Sale tabs, the rail and the grid.
export function ListingsView({
  crumbs,
  title,
  listings,
  allListings,
  activeTab,
  basePath,
  activeSlug,
  search,
  empty,
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  listings: Listing[];
  allListings?: Listing[];
  activeTab: ListingKind | "all";
  basePath: string;
  activeSlug?: string;
  search?: { q?: string; filter?: string };
  empty: { title: string; message: string };
}) {
  const [tab, setTab] = useState<ListingKind | "all">(activeTab);
  const gridRef = useRef<HTMLDivElement>(null);
  const switchedRef = useRef(false);

  useEffect(() => {
    setTab(activeTab);
  }, [activeTab]);

  useEffect(() => {
    const onPopState = () => {
      const f = new URLSearchParams(window.location.search).get("filter");
      switchedRef.current = true;
      setTab(f === "barter" || f === "sale" ? f : "all");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const visibleListings = allListings
    ? tab === "all"
      ? allListings
      : allListings.filter((l) => l.kind === tab)
    : listings;

  useEffect(() => {
    if (!switchedRef.current) return;
    switchedRef.current = false;
    const grid = gridRef.current;
    if (!grid) return;
    const kids = Array.from(grid.children) as HTMLElement[];
    if (!kids.length) return;
    if (prefersReducedMotion()) {
      gsap.set(kids, { opacity: 1, y: 0, clearProps: "transform" });
      return;
    }
    gsap.fromTo(
      kids,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.26,
        stagger: 0.025,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform",
      }
    );
  }, [tab]);

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-(--bb-section-y) pt-8 sm:px-6 sm:pt-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <ol className="flex flex-wrap items-center gap-2">
          {crumbs.map((c, n) => (
            <li key={c.label} className="flex items-center gap-2">
              {n > 0 && <span aria-hidden>/</span>}
              {c.href ? (
                <Link href={c.href} className="font-bold underline-offset-4 hover:text-ink hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-bold text-ink">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {search && (
        <form action="/explore" method="GET" role="search" className="mb-10">
          <label htmlFor="explore-q" className="sr-only">Search for items</label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 sm:left-5 -translate-y-1/2 text-ink-soft" />
            <input
              id="explore-q"
              type="search"
              name="q"
              defaultValue={search.q ?? ""}
              placeholder="Search for items here"
              className="min-h-14 w-full rounded-pill border border-line-strong bg-card pl-12 pr-26 text-base sm:min-h-16 sm:pl-14 sm:pr-32 sm:text-lg text-ink shadow-bb placeholder:text-ink-soft focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent-ink/30"
            />
            {tab !== "all" && <input type="hidden" name="filter" value={tab} />}
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 min-h-11 -translate-y-1/2 rounded-pill bg-ink px-4 text-sm sm:right-2 sm:min-h-12 sm:px-6 font-bold text-on-dark transition-colors hover:bg-[color-mix(in_srgb,var(--bb-ink)_86%,white)]"
            >
              Search
            </button>
          </div>
        </form>
      )}

      <div className="mb-8 flex flex-col gap-5 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 data-reveal="lines" className="font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em] text-ink">
            {title}
          </h1>
          <p className="mt-2 text-ink-soft" aria-live="polite">
            {visibleListings.length} {visibleListings.length === 1 ? "item" : "items"}
          </p>
        </div>
        <FilterTabs
          active={tab}
          basePath={basePath}
          onSelect={(nextTab, href) => {
            if (nextTab === tab) return;
            switchedRef.current = true;
            setTab(nextTab);
            if (typeof window !== "undefined") {
              const target = href === "?" ? window.location.pathname : href;
              window.history.pushState(null, "", target);
            }
          }}
        />
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-start">
        <CategoryRail activeSlug={activeSlug} />
        <section aria-label="Listings" className="min-w-0 grow">
          {visibleListings.length === 0 ? (
            <EmptyState title={empty.title} message={empty.message} />
          ) : (
            <div ref={gridRef} key={`${activeSlug ?? ""}-${search?.q ?? ""}`} data-reveal="stagger" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {visibleListings.map((l) => (
                <ListingCard key={l.id} listing={l} sizes="(min-width: 1024px) 290px, 50vw" />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
