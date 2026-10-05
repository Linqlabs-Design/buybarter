"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "./Button";
import type { Listing } from "@/data/types";
import { Ngn } from "./Ngn";

// Frozen: a carousel of live listings, each with title, price, "View Item".
// Restyled: light scrim, one price (no strikethrough), dots for position.
export function Hero({ slides }: { slides: Listing[] }) {
  const [i, setI] = useState(0);
  const s = slides[i];
  if (!s) return null;

  return (
    <section className="relative bg-ink text-white overflow-hidden">
      {s.image && (
        <div className="absolute inset-0 z-0 opacity-25">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.image}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover filter blur-xs scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/60" />
        </div>
      )}
      <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28 flex flex-col items-center text-center gap-4 min-h-[420px] justify-center relative z-10">
        <p className="text-xs font-bold tracking-widest text-accent uppercase">
          {s.kind === "barter" ? "For barter" : "For sale"}
        </p>
        <h1 className="text-4xl sm:text-5xl font-black leading-tight max-w-2xl">
          {s.title}
        </h1>
        <p className="text-2xl font-bold text-white/90">
          <Ngn value={s.priceNgn} />
        </p>
        <Link href={`/item/${s.id}`}>
          <Button className="px-6 py-2.5 text-base cursor-pointer">View Item</Button>
        </Link>
        <div className="flex items-center gap-4 mt-6">
          <button
            type="button"
            aria-label="Previous slide"
            className="text-2xl text-accent hover:text-accent/80 transition-colors px-2 py-1 cursor-pointer"
            onClick={() => setI((i + slides.length - 1) % slides.length)}
          >
            &lsaquo;
          </button>
          <div className="flex gap-2.5">
            {slides.map((_, n) => (
              <button
                key={n}
                type="button"
                aria-label={`Go to slide ${n + 1}`}
                onClick={() => setI(n)}
                className={`h-2.5 w-2.5 rounded-full transition-all cursor-pointer ${
                  n === i ? "bg-accent scale-110" : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next slide"
            className="text-2xl text-accent hover:text-accent/80 transition-colors px-2 py-1 cursor-pointer"
            onClick={() => setI((i + 1) % slides.length)}
          >
            &rsaquo;
          </button>
        </div>
      </div>
    </section>
  );
}
