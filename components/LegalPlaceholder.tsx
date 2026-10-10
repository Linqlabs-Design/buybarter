import Link from "next/link";
import { FileText } from "lucide-react";
import { Footer } from "./Footer";
import { Header } from "./Header";

// The live legal text was never captured (frozen-ux-spec.md section 6, item 4), so these pages
// hold a labelled placeholder. Never write legal text here.
export function LegalPlaceholder({ title, noun }: { title: string; noun: string }) {
  return (
    <>
      <Header />
      <main id="main" className="grow w-full max-w-3xl mx-auto px-5 sm:px-6 py-16 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft mb-3">Legal</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink" data-reveal="lines">
          {title}
        </h1>
        <div className="mt-10 rounded-bb-lg border border-dashed border-line-strong bg-card p-6 sm:p-8 flex gap-4 items-start">
          <span className="shrink-0 grid place-items-center size-11 rounded-full bg-surface-tint text-ink">
            <FileText aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <div className="space-y-3">
            <span className="inline-block rounded-pill bg-surface-tint px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink-soft">
              Placeholder
            </span>
            <p className="text-base text-ink leading-relaxed">
              BuyBarter&apos;s {title} will appear here. Contact{" "}
              <Link href="mailto:support@buybarter.co" className="font-bold text-accent-ink underline underline-offset-4">
                support@buybarter.co
              </Link>{" "}
              for the current {noun}.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
