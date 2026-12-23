import { ExploreView } from "@/components/ExploreView";

export const metadata = { title: "Explore | BuyBarter" };
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ filter: "barter" }, { filter: "sale" }];
}

export default async function ExploreFiltered({ params }: { params: Promise<{ filter: string }> }) {
  return <ExploreView filter={(await params).filter} />;
}
