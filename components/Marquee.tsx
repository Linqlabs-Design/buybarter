"use client";
import { useRef } from "react";
import { ScrollTrigger, gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";

// Frozen copy, frozen position (above the header). It drifts on its own and speeds up with the
// scroll velocity, in the scroll's direction. Reduced motion: a still strip.
export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = track.current;
      if (!el || prefersReducedMotion()) return;
      const loop = gsap.to(el, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
      let settle: gsap.core.Tween | undefined;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const v = self.getVelocity();
          const boost = gsap.utils.clamp(-6, 6, v / 300);
          if (Math.abs(boost) < 0.2) return;
          settle?.kill();
          loop.timeScale(boost < 0 ? -1 + boost : 1 + boost);
          settle = gsap.to(loop, { timeScale: boost < 0 ? -1 : 1, duration: 1.2, ease: "power2.out" });
        },
      });
    },
    { scope: track },
  );

  const run = (copy: number) =>
    items.map((t, n) => (
      <span key={`${copy}-${n}`} className="flex items-center gap-6 pr-6">
        <span className={n % 3 === 1 ? "text-accent-on-dark" : ""}>{t}</span>
        <span aria-hidden className="size-1 rounded-full bg-on-dark-soft" />
      </span>
    ));

  return (
    <div className="relative z-50 overflow-clip bg-marquee text-on-dark">
      <p className="sr-only">{items.join(" ")}</p>
      <div ref={track} data-marquee-track aria-hidden className="flex w-max bg-marquee py-2.5 text-xs font-bold tracking-wide">
        {/* Two identical halves so a -50% shift loops without a seam; each half fills a wide screen. */}
        <div className="flex">{run(0)}{run(1)}{run(2)}</div>
        <div className="flex">{run(3)}{run(4)}{run(5)}</div>
      </div>
    </div>
  );
}
