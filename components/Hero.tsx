"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Listing } from "@/data/types";
import { EASE, SplitText, finePointer, gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { ButtonLink } from "./Button";
import { KindTag } from "./KindTag";
import { Ngn } from "./Ngn";

const DWELL = 6.5; // seconds per slide

// Frozen (frozen-ux-spec.md section 3, Home item 3): a carousel of live listings, each with title,
// price and "View Item". Ours: the promise beside it, one real price (no struck-through price), a
// bright photographic stage, autoplay that pauses on hover, keyboard focus and reduced motion.
// The promise and lede are BuyBarter's own words (the site tagline and its FAQ answer).
export function Hero({ slides }: { slides: Listing[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const timer = useRef<gsap.core.Tween | null>(null);
  const first = useRef(true);
  const touch = useRef<{ x: number; y: number; lx: number; ly: number } | null>(null);
  const n = slides.length;

  const go = useCallback((to: number) => setI(((to % n) + n) % n), [n]);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !finePointer() || !root.current) return;
      // Cursor parallax: the photo drifts against the pointer, the caption card with it, at depth.
      const media = root.current.querySelector("[data-parallax]");
      const card = caption.current;
      const mx = gsap.quickTo(media, "x", { duration: 0.9, ease: "power3.out" });
      const my = gsap.quickTo(media, "y", { duration: 0.9, ease: "power3.out" });
      const cx = gsap.quickTo(card, "x", { duration: 0.9, ease: "power3.out" });
      const cy = gsap.quickTo(card, "y", { duration: 0.9, ease: "power3.out" });
      const stage = root.current.querySelector<HTMLElement>("[data-hero-media]");
      const move = (e: PointerEvent) => {
        const r = stage!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        mx(px * -22);
        my(py * -16);
        cx(px * 10);
        cy(py * 8);
      };
      const leave = () => {
        mx(0); my(0); cx(0); cy(0);
      };
      stage?.addEventListener("pointermove", move);
      stage?.addEventListener("pointerleave", leave);
      return () => {
        stage?.removeEventListener("pointermove", move);
        stage?.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root },
  );

  // Slide change: cross-fade the photos, reveal the caption by masked lines.
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const media = gsap.utils.toArray<HTMLElement>("[data-slide-media]", el);
      const reduce = prefersReducedMotion();
      if (first.current || reduce) {
        media.forEach((m, k) => gsap.set(m, { autoAlpha: k === i ? 1 : 0, scale: 1 }));
        first.current = false;
        return;
      }
      media.forEach((m, k) => {
        if (k === i) gsap.fromTo(m, { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 1.3, ease: EASE, zIndex: 2 });
        else gsap.to(m, { autoAlpha: 0, duration: 0.9, ease: "power2.out", zIndex: 1 });
      });
      const title = el.querySelector<HTMLElement>("[data-slide-title]");
      if (title) {
        const split = SplitText.create(title, { type: "lines", mask: "lines" });
        gsap.from(split.lines, { yPercent: 115, duration: 0.95, ease: EASE, stagger: 0.07 });
      }
      gsap.from(el.querySelectorAll("[data-slide-meta]"), { y: 14, autoAlpha: 0, duration: 0.7, ease: EASE, stagger: 0.06, delay: 0.12 });
    },
    { dependencies: [i], scope: root },
  );

  // Autoplay is the progress bar: when the active bar fills, the next slide comes in.
  useGSAP(
    () => {
      timer.current?.kill();
      const bars = gsap.utils.toArray<HTMLElement>("[data-progress]", root.current);
      gsap.set(bars, { clearProps: "transform" });
      const bar = bars[i];
      if (!bar || prefersReducedMotion() || n < 2) return;
      timer.current = gsap.fromTo(
        bar,
        { scaleX: 0 },
        { scaleX: 1, duration: DWELL, ease: "none", onComplete: () => go(i + 1) },
      );
    },
    { dependencies: [i], scope: root },
  );

  useEffect(() => {
    const t = timer.current;
    if (!t) return;
    if (paused) t.pause();
    else t.resume();
  }, [paused, i]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const s = slides[i];
  if (!s) return null;

  return (
    <section
      ref={root}
      data-hero
      aria-roledescription="carousel"
      aria-label="Featured listings"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={(e) => (e.target as HTMLElement).matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative overflow-clip"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,var(--bb-accent-tint),transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pb-14 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-14">
        <div className="lg:col-span-6">
          <p data-reveal="up" className="mb-5 inline-flex items-center gap-2 rounded-pill border border-line bg-card px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            Buy, sell or barter
          </p>
          <h1
            data-reveal="lines"
            className="font-display text-(length:--bb-text-display) font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Trade your goods without the need for cash.
          </h1>
          <p data-reveal="up" data-delay="0.15" className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            Buybarter is an all-in-one platform where you can buy, sell, or barter goods and services with real people.
          </p>
          <div data-reveal="up" data-delay="0.25" className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/auth/signup" size="lg" magnetic>
              Get Started
            </ButtonLink>
            <ButtonLink href="/explore" size="lg" variant="ghost">
              Explore Items
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6" data-reveal="up" data-delay="0.1">
          <div
            data-hero-media
            className="relative touch-pan-y overflow-clip rounded-bb-lg bg-card shadow-bb-lg"
            onTouchStart={(e) => {
              const t = e.touches[0];
              touch.current = { x: t.clientX, y: t.clientY, lx: t.clientX, ly: t.clientY };
            }}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (touch.current && t) Object.assign(touch.current, { lx: t.clientX, ly: t.clientY });
            }}
            onTouchEnd={() => {
              const t = touch.current;
              touch.current = null;
              if (!t) return;
              const dx = t.lx - t.x;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(t.ly - t.y)) go(dx < 0 ? i + 1 : i - 1);
            }}
          >
            <div className="relative aspect-[5/4] overflow-clip sm:aspect-[16/11] lg:aspect-auto lg:h-[min(600px,calc(100svh-var(--bb-header-h)-150px))] lg:min-h-[440px]">
            <div data-parallax className="absolute -inset-6">
              {slides.map((sl, k) => (
                <div key={sl.id} data-slide-media className="absolute inset-0" style={{ opacity: k === 0 ? 1 : 0 }}>
                  <Image
                    src={sl.image!}
                    alt={k === i ? sl.imageAlt ?? sl.title : ""}
                    fill
                    preload={k === 0}
                    fetchPriority={k === 0 ? "high" : "low"}
                    sizes="(min-width: 1024px) 680px, 100vw"
                    className="object-cover"
                    style={{ objectPosition: sl.imageFocus ?? "50% 50%" }}
                  />
                </div>
              ))}
            </div>
            </div>

            <div
              ref={caption}
              aria-live={paused ? "polite" : "off"}
              className="relative z-10 mx-3 -mt-10 mb-3 rounded-bb border border-white/50 bg-card/88 p-4 shadow-bb-lg frost sm:absolute sm:bottom-5 sm:left-5 sm:m-0 sm:w-[min(23rem,calc(100%-2.5rem))] sm:p-5"
            >
              <div className="flex items-center justify-between gap-3" data-slide-meta>
                <KindTag kind={s.kind} />
                <span className="text-xs font-bold tabular-nums text-ink-soft">
                  {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                </span>
              </div>
              <p key={s.id} data-slide-title className="mt-2.5 font-display text-lg font-bold leading-tight tracking-tight text-ink sm:text-2xl">
                {s.title}
              </p>
              <div className="mt-3 flex items-center justify-between gap-3" data-slide-meta>
                <p className="text-lg font-black text-ink">
                  <Ngn value={s.priceNgn} />
                </p>
                <ButtonLink href={`/item/${s.id}`} variant="dark">
                  View Item <ArrowRight aria-hidden className="size-4" />
                </ButtonLink>
              </div>
            </div>

            <div className="absolute right-3 top-3 z-10 flex gap-2 sm:right-5 sm:top-5">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => go(i - 1)}
                className="grid size-11 place-items-center rounded-full border border-white/60 bg-card/75 text-ink shadow-bb frost transition-colors hover:bg-card"
              >
                <ArrowLeft aria-hidden className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => go(i + 1)}
                className="grid size-11 place-items-center rounded-full border border-white/60 bg-card/75 text-ink shadow-bb frost transition-colors hover:bg-card"
              >
                <ArrowRight aria-hidden className="size-5" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2" role="group" aria-label="Choose a slide">
            {slides.map((sl, k) => (
              <button
                key={sl.id}
                type="button"
                aria-label={`Go to slide ${k + 1}: ${sl.title}`}
                aria-current={k === i || undefined}
                onClick={() => go(k)}
                className="group relative h-11 flex-1 sm:flex-none sm:w-16"
              >
                <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-clip rounded-pill bg-line">
                  <span
                    data-progress={k}
                    className={`absolute inset-0 origin-left rounded-pill bg-ink ${k === i ? "" : "scale-x-0"}`}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
