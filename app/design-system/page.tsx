import { Button } from "@/components/Button";
import { CategoryTile } from "@/components/CategoryTile";
import { FilterTabs } from "@/components/FilterTabs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ListingCard } from "@/components/ListingCard";
import { Marquee } from "@/components/Marquee";
import { TokenPlayground } from "@/components/TokenPlayground";
import { categories } from "@/data/categories";
import { seedListings } from "@/data/seed";
import { tradeMode } from "@/lib/config";

const colors = [
  ["accent", "--bb-accent"], ["accent-tint", "--bb-accent-tint"], ["ink", "--bb-ink"],
  ["ink-soft", "--bb-ink-soft"], ["surface", "--bb-surface"], ["card", "--bb-card"],
  ["line", "--bb-line"], ["danger", "--bb-danger"], ["marquee", "--bb-marquee"],
];
const type = [
  ["display", "--bb-text-display"], ["xl", "--bb-text-xl"], ["lg", "--bb-text-lg"],
  ["base", "--bb-text-base"], ["sm", "--bb-text-sm"], ["xs", "--bb-text-xs"],
];

function H({ children }: { children: string }) {
  return <h2 className="text-xl font-bold mt-12 mb-4 border-b border-line pb-2">{children}</h2>;
}

export default function DesignSystem() {
  return (
    <>
      <Marquee items={["Flash sales currently going on!!!", "Placeholder marquee"]} />
      <Header />
      <main className="max-w-5xl mx-auto w-full px-6 py-10">
        <h1 className="text-4xl font-black">BuyBarter design system</h1>
        <p className="text-ink-soft mt-2">Living tokens page. Trade mode: <code>{tradeMode}</code>. Tokens measured from the live site 2026-09-24.</p>
        <div className="mt-4"><TokenPlayground /></div>

        <H>Colour</H>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
          {colors.map(([name, v]) => (
            <div key={name} className="text-xs">
              <div className="h-16 rounded-bb border border-line" style={{ background: `var(${v})` }} />
              <p className="mt-1 font-bold">{name}</p>
              <p className="text-ink-soft">{v}</p>
            </div>
          ))}
        </div>

        <H>Type (Lato)</H>
        <div className="space-y-2">
          {type.map(([name, v]) => (
            <p key={name} style={{ fontSize: `var(${v})` }}>{name}: Trade your goods without the need for cash</p>
          ))}
        </div>

        <H>Buttons</H>
        <div className="flex gap-3"><Button>View Item</Button><Button variant="ghost">Propose a trade</Button></div>

        <H>Filter tabs</H>
        <div className="space-y-3"><FilterTabs active="all" /><br /><FilterTabs active="barter" /></div>

        <H>Category tiles (from data/categories.ts)</H>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6">
          {categories.map((c) => <CategoryTile key={c.slug} category={c} />)}
        </div>

        <H>Listing cards, sale and barter</H>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {seedListings.slice(0, 8).map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>
      </main>
      <Footer />
    </>
  );
}
