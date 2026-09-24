import Link from "next/link";

// Scaffold placeholder. The real homepage is plan step 4.
export default function Home() {
  return (
    <main className="max-w-xl mx-auto p-10 space-y-3">
      <h1 className="text-3xl font-black">BuyBarter redesign scaffold</h1>
      <p className="text-ink-soft">Pages come in later builds.</p>
      <Link href="/design-system" className="text-accent underline">Open the design system</Link>
    </main>
  );
}
