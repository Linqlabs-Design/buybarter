import type { ReactNode } from "react";
import { Button, ButtonLink } from "@/components/Button";
import { CategoryRail } from "@/components/CategoryRail";
import { CategoryTile } from "@/components/CategoryTile";
import { EmptyState } from "@/components/EmptyState";
import { FilterTabs } from "@/components/FilterTabs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { KindTag } from "@/components/KindTag";
import { ListingCard } from "@/components/ListingCard";
import { ListingDetailActions } from "@/components/ListingDetailActions";
import { Marquee } from "@/components/Marquee";
import { TokenPlayground } from "@/components/TokenPlayground";
import { TradeAction } from "@/components/TradeAction";
import { ContrastTable } from "@/components/ds/ContrastTable";
import { MotionSamples } from "@/components/ds/MotionSamples";
import { categories, tradeTile } from "@/data/categories";
import { seedListings } from "@/data/seed";
import { tradeMode } from "@/lib/config";

export const metadata = { title: "Design system | BuyBarter" };

// The living design system: every token, type step and component, rendered from the same code the
// site uses. Edit a token in app/globals.css (or with the colour picker below) and every instance moves.
const colours: [string, string, string][] = [
  ["accent", "--bb-accent", "Buttons and the trade/sale tag only (measured)"],
  ["accent-ink", "--bb-accent-ink", "Orange as text on light surfaces"],
  ["accent-tint", "--bb-accent-tint", "Measured tint"],
  ["on-accent", "--bb-on-accent", "Labels on orange"],
  ["ink", "--bb-ink", "Headings, body, navy panels"],
  ["ink-soft", "--bb-ink-soft", "Secondary text"],
  ["surface", "--bb-surface", "Page"],
  ["surface-tint", "--bb-surface-tint", "Tinted sections, chips"],
  ["card", "--bb-card", "Cards, sheets"],
  ["line", "--bb-line", "Hairlines"],
  ["line-strong", "--bb-line-strong", "Inputs, ghost buttons"],
  ["marquee", "--bb-marquee", "Flash-sale strip (measured)"],
  ["on-dark-soft", "--bb-on-dark-soft", "Secondary text on navy"],
  ["accent-on-dark", "--bb-accent-on-dark", "Marquee highlight"],
  ["danger", "--bb-danger", "Measured; borders and icons"],
  ["danger-ink", "--bb-danger-ink", "Error text"],
  ["success-ink", "--bb-success-ink", "Success icon"],
  ["success-tint", "--bb-success-tint", "Success disc"],
];
const typeSteps: [string, string, string][] = [
  ["display", "--bb-text-display", "font-display font-extrabold tracking-[-0.035em] leading-[0.98]"],
  ["2xl", "--bb-text-2xl", "font-display font-bold tracking-[-0.03em] leading-[1.05]"],
  ["xl", "--bb-text-xl", "font-display font-bold tracking-tight"],
  ["lg", "--bb-text-lg", ""],
  ["base", "--bb-text-base", ""],
  ["sm", "--bb-text-sm", ""],
  ["xs", "--bb-text-xs", "font-bold uppercase tracking-[0.14em]"],
];
const scale: [string, string][] = [
  ["space-1", "--bb-space-1"], ["space-2", "--bb-space-2"], ["space-3", "--bb-space-3"], ["space-4", "--bb-space-4"],
  ["space-6", "--bb-space-6"], ["space-8", "--bb-space-8"], ["space-12", "--bb-space-12"],
];

function Block({ id, title, note, children }: { id: string; title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section data-ds={id} className="border-t border-line py-12">
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{title}</h2>
      {note && <p className="mt-2 max-w-2xl text-ink-soft">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function DesignSystem() {
  const barter = seedListings.find((l) => l.kind === "barter")!;
  const sale = seedListings.find((l) => l.kind === "sale")!;
  return (
    <>
      <Marquee items={["Flash sales currently going on!!!", "Stand a chance to win N30,000 cash price."]} />
      <Header />
      <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 sm:px-6">
        <h1 className="font-display text-(length:--bb-text-display) font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
          Design system
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Tokens and components, rendered live from the site&apos;s own code. Trade mode: <code className="font-bold text-ink">{tradeMode}</code>.
        </p>
        <div className="mt-6">
          <TokenPlayground />
        </div>

        <Block id="colour" title="Colour" note="Orange is the only accent and appears on buttons and the trade/sale tag only. Navy carries text; the surfaces are warm off-whites.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {colours.map(([name, v, use]) => (
              <div key={name} data-swatch={name} className="text-xs">
                <div className="h-20 rounded-bb border border-line" style={{ background: `var(${v})` }} />
                <p className="mt-2 font-bold text-ink">{name}</p>
                <p className="font-mono text-ink-soft">{v}</p>
                <p className="mt-0.5 text-ink-soft">{use}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block id="contrast" title="Contrast (WCAG AA)" note="Measured from the live CSS variables in this browser. Every text pair the site uses passes 4.5:1.">
          <ContrastTable />
        </Block>

        <Block id="type" title="Type" note="Bricolage Grotesque for display (600 to 800), Lato for body (400, 700, 900); both self-hosted by next/font. Naira sign in Noto Sans.">
          <div className="space-y-5">
            {typeSteps.map(([name, v, cls]) => (
              <div key={name} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                <p className="font-mono text-xs text-ink-soft">{name} · {v}</p>
                <p className={`text-ink ${cls}`} style={{ fontSize: `var(${v})` }}>
                  Trade your goods without the need for cash
                </p>
              </div>
            ))}
          </div>
        </Block>

        <Block id="space" title="Space, radius, shadow">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-2">
              {scale.map(([n, v]) => (
                <div key={n} className="flex items-center gap-3 text-xs">
                  <span className="w-20 font-mono text-ink-soft">{n}</span>
                  <span className="h-3 rounded-pill bg-ink" style={{ width: `var(${v})` }} />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-end gap-4 text-xs text-ink-soft">
              {["--bb-radius-sm", "--bb-radius", "--bb-radius-lg", "--bb-radius-pill"].map((r) => (
                <div key={r} className="text-center">
                  <div className="size-20 border-2 border-ink bg-card" style={{ borderRadius: `var(${r})` }} />
                  <p className="mt-2 font-mono">{r.replace("--bb-", "")}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-4 text-xs text-ink-soft">
              {["--bb-shadow", "--bb-shadow-lg"].map((s) => (
                <div key={s} className="text-center">
                  <div className="size-24 rounded-bb bg-card" style={{ boxShadow: `var(${s})` }} />
                  <p className="mt-3 font-mono">{s.replace("--bb-", "")}</p>
                </div>
              ))}
            </div>
          </div>
        </Block>

        <Block id="buttons" title="Buttons and tags">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="dark">Dark</Button>
            <Button variant="ghost">Ghost</Button>
            <span className="rounded-bb bg-ink p-2"><Button variant="ghost-light">Ghost on navy</Button></span>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
            <ButtonLink href="/explore" variant="ghost">As a link</ButtonLink>
            <KindTag kind="barter" />
            <KindTag kind="sale" />
          </div>
        </Block>

        <Block id="filter-tabs" title="Filter tabs (frozen labels)">
          <div className="flex flex-col items-start gap-3">
            <FilterTabs active="all" basePath="/explore" />
            <FilterTabs active="barter" basePath="/explore" />
            <FilterTabs active="sale" basePath="/explore" />
          </div>
        </Block>

        <Block id="listing-card" title="Listing card" note="One card everywhere: 4:5 photo, tag, category and city, title, one price, what a barter owner wants.">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            <ListingCard listing={barter} />
            <ListingCard listing={sale} />
          </div>
        </Block>

        <Block id="category-tile" title="Category tiles" note="Lucide line icons, one per category; Trade is the dark tile.">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            <CategoryTile trade={tradeTile} />
            {categories.map((c) => (
              <CategoryTile key={c.slug} category={c} />
            ))}
          </div>
        </Block>

        <Block id="category-rail" title="Category rail">
          <div className="max-w-xs">
            <CategoryRail activeSlug="clothing-accessories" />
          </div>
        </Block>

        <Block id="marquee" title="Marquee" note="Drifts and speeds up with scroll velocity; still under reduced motion.">
          <div className="overflow-clip rounded-bb">
            <Marquee items={["Flash sales currently going on!!!", "Stand a chance to win N30,000 cash price."]} />
          </div>
        </Block>

        <Block id="empty-state" title="Empty state (frozen copy)">
          <EmptyState />
        </Block>

        <Block id="trade-action" title="Trade action, in each tradeMode" note="Opens the sheet with a Flip from the button; Esc, the scrim or the close button shuts it.">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-bb border border-line bg-card p-5">
              <p className="text-sm font-bold text-ink">off</p>
              <p className="mt-1 text-sm text-ink-soft">Nothing renders (strict frozen UX).</p>
              <TradeAction listingId="ds-off" forcedMode="off" />
            </div>
            <div className="rounded-bb border border-line bg-card p-5">
              <p className="mb-3 text-sm font-bold text-ink">visual (default)</p>
              <TradeAction listingId="ds-visual" wants={barter.wants} sellerName={barter.sellerName} forcedMode="visual" />
            </div>
            <div className="rounded-bb border border-line bg-card p-5">
              <p className="mb-3 text-sm font-bold text-ink">real (this browser only)</p>
              <TradeAction listingId="ds-real" wants={barter.wants} sellerName={barter.sellerName} forcedMode="real" />
            </div>
          </div>
        </Block>

        <Block id="detail-actions" title="Item detail buttons (frozen)">
          <div className="max-w-xl">
            <ListingDetailActions sellerName={barter.sellerName!} city={barter.city} />
          </div>
        </Block>

        <Block id="motion" title="Motion" note="GSAP with ScrollTrigger, SplitText and Flip; Lenis smooth scroll. Reduced motion: nothing hidden, nothing moves.">
          <MotionSamples />
        </Block>
      </main>
      <Footer />
    </>
  );
}
