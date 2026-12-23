import { ExploreView } from "@/components/ExploreView";

export const metadata = { title: "Explore | BuyBarter" };

export default async function ExploreSearch({ searchParams }: { searchParams: Promise<{ q?: string; filter?: string }> }) {
  return <ExploreView {...await searchParams} />;
}
