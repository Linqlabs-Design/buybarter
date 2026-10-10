"use client";
import { useRef } from "react";
import { RotateCcw } from "lucide-react";
import { EASE, SplitText, gsap, prefersReducedMotion } from "@/lib/motion";
import { Button } from "../Button";

// Live motion samples: replay the masked line reveal and the stagger; the button and card beside
// them use the same data-magnetic / data-tilt hooks as the site.
export function MotionSamples() {
  const title = useRef<HTMLParagraphElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const replay = () => {
    if (prefersReducedMotion()) return;
    const s = SplitText.create(title.current!, { type: "lines", mask: "lines" });
    gsap.from(s.lines, { yPercent: 115, duration: 1.05, ease: EASE, stagger: 0.09, onComplete: () => s.revert() });
    gsap.from(grid.current!.children, { y: 36, autoAlpha: 0, duration: 0.9, ease: EASE, stagger: 0.07 });
  };
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="rounded-bb border border-line bg-card p-6 lg:col-span-2">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">Masked line reveal and stagger</p>
        <p ref={title} className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-ink">
          Trade your goods without the need for cash.
        </p>
        <div ref={grid} className="mt-5 grid grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((n) => (
            <span key={n} className="h-14 rounded-bb-sm bg-surface-tint" />
          ))}
        </div>
        <Button variant="ghost" className="mt-5" onClick={replay}>
          <RotateCcw aria-hidden className="size-4" /> Replay
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        <div className="grid flex-1 place-items-center rounded-bb border border-line bg-card p-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">Magnetic button</p>
          <Button magnetic size="lg">
            Get Started
          </Button>
        </div>
        <div data-tilt className="grid flex-1 place-items-center rounded-bb border border-line bg-card p-6 shadow-bb">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">Card tilt: move the cursor here</p>
        </div>
      </div>
    </div>
  );
}
