"use client";
import { useState } from "react";
import { Button } from "./Button";
import type { Listing } from "@/data/types";
import { Ngn } from "./Ngn";

// Frozen: a carousel of live listings, each with title, price, "View Item".
// Restyled: light scrim, one price (no strikethrough), dots for position.
export function Hero({ slides }: { slides: Listing[] }) {
  const [i, setI] = useState(0);
  const s = slides[i];
  return (
    <section className="relative bg-ink text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28 flex flex-col items-center text-center gap-4 min-h-[420px] justify-center">
        <p className="text-xs font-bold tracking-widest text-accent uppercase">{s.kind === "barter" ? "For barter" : "For sale"}</p>
        <h1 className="text-4xl sm:text-5xl font-black leading-tight max-w-2xl">{s.title}</h1>
        <p className="text-xl text-white/80"><Ngn value={s.priceNgn} /></p>
        <Button>View Item</Button>
        <div className="flex items-center gap-4 mt-4">
          <button aria-label="Previous" className="text-2xl text-accent" onClick={() => setI((i + slides.length - 1) % slides.length)}>&lsaquo;</button>
          <div className="flex gap-2">
            {slides.map((_, n) => (
              <span key={n} className={`h-2 w-2 rounded-full ${n === i ? "bg-accent" : "bg-white/30"}`} />
            ))}
          </div>
          <button aria-label="Next" className="text-2xl text-accent" onClick={() => setI((i + 1) % slides.length)}>&rsaquo;</button>
        </div>
      </div>
    </section>
  );
}
