"use client";
import { useId, useState } from "react";
import { Plus } from "lucide-react";

// The four questions are frozen (frozen-ux-spec.md section 3, Home item 9). Answers are the live
// site's, read on 2026-10-09, with its em dashes set as colons or commas.
const items: { q: string; a: React.ReactNode }[] = [
  {
    q: "What is Buybarter?",
    a: (
      <p>
        Buybarter is an all-in-one platform where you can buy, sell, or barter goods and services with real people.
        It&apos;s the smarter way to trade, whether you&apos;re using cash or exchanging value directly.
      </p>
    ),
  },
  {
    q: "How does Buybarter work?",
    a: (
      <>
        <p>Simple:</p>
        <ul className="mt-2 space-y-1">
          <li><b className="text-ink">Buy:</b> find what you want and pay securely.</li>
          <li><b className="text-ink">Sell:</b> post your items or services for sale.</li>
          <li><b className="text-ink">Barter:</b> swap your items or services directly with someone else, no money needed.</li>
        </ul>
        <p className="mt-2">You choose how you want to trade. We just make it safe and easy.</p>
      </>
    ),
  },
  {
    q: "Is bartering really allowed in Nigeria?",
    a: (
      <p>
        Yes! Bartering is 100% legal in Nigeria. It&apos;s one of the oldest forms of trade: we&apos;re just making it
        digital, modern, and secure.
      </p>
    ),
  },
  {
    q: "What kind of things can I trade or barter?",
    a: (
      <>
        <p>You can trade:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Phones, gadgets, fashion, furniture</li>
          <li>Services like design, photography, tailoring</li>
          <li>Even skills, like tutoring, repairs, or event work</li>
        </ul>
        <p className="mt-2">If it&apos;s legal and valuable, you can post it.</p>
      </>
    ),
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(({ q, a }, n) => {
        const isOpen = open === n;
        return (
          <div key={q}>
            <h3>
              <button
                type="button"
                id={`${base}-q${n}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${n}`}
                onClick={() => setOpen(isOpen ? null : n)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-bold tracking-tight text-ink sm:text-xl"
              >
                {q}
                <span
                  aria-hidden
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-bb ${
                    isOpen ? "rotate-45 border-ink bg-ink text-on-dark" : "border-line-strong text-ink"
                  }`}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={`${base}-a${n}`}
              role="region"
              aria-labelledby={`${base}-q${n}`}
              className={`grid transition-[grid-template-rows] duration-400 ease-bb ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="min-h-0 overflow-hidden" inert={!isOpen}>
                <div className="max-w-2xl pb-6 pr-12 text-base leading-relaxed text-ink-soft">{a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
