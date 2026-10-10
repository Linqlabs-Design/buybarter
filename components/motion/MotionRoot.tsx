"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import {
  EASE,
  ScrollTrigger,
  SplitText,
  finePointer,
  getLenis,
  gsap,
  prefersReducedMotion,
  setLenis,
  useGSAP,
} from "@/lib/motion";

/*
  The site's motion vocabulary, wired once in the root layout and re-run per route:
    data-reveal="lines"    masked line reveal (SplitText mask: 'lines')
    data-reveal="up"       one element rises in
    data-reveal="stagger"  children rise in a stagger, batched as they enter
    data-magnetic          the element leans toward the cursor (gsap.quickTo)
    data-tilt              the card tilts toward the cursor in 3D
    data-sheet             sibling sections stack like sheets, the covered one recedes (scrubbed)
    data-scrub-line        a step rail that fills with scroll progress (scrubbed)
  Reduced motion: nothing is hidden, nothing moves, Lenis never starts.
*/
export function MotionRoot() {
  const pathname = usePathname();

  // Lenis for the life of the app. Touch stays native (syncTouch off).
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = document.documentElement;
      // Next has already reset the scroll on navigation; bring Lenis's target in line with it.
      getLenis()?.scrollTo(window.scrollY, { immediate: true, force: true });

      if (prefersReducedMotion()) {
        root.classList.add("motion-ready");
        return;
      }
      const off: Array<() => void> = [];
      const on = (el: Element, type: string, fn: EventListener) => {
        el.addEventListener(type, fn);
        off.push(() => el.removeEventListener(type, fn));
      };

      // Runs now and again whenever new reveal targets or pointer targets enter the DOM (a filter
      // change re-renders the grid without a route change).
      const scan = contextSafe!(() => {
      for (const el of gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-revealed])")) {
        const kind = el.dataset.reveal;
        // A reveal inside another reveal measures from the outer one: measuring itself would include
        // the outer element's start offset and push its trigger line below where it comes to rest.
        const host = (el.parentElement?.closest("[data-reveal]") as HTMLElement | null) ?? el;
        // Show the parent first, then build the .from() tweens, so their end state is "visible".
        el.dataset.revealed = "";
        if (kind === "lines") {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 115,
                duration: 1.05,
                ease: EASE,
                stagger: 0.09,
                scrollTrigger: { trigger: host, start: "top 98%", once: true },
              }),
          });
        } else if (kind === "up") {
          // opacity, not autoAlpha: a visibility:hidden element cannot take keyboard focus.
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.95,
            ease: EASE,
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: host, start: "top 98%", once: true },
          });
        } else if (kind === "stagger") {
          const kids = Array.from(el.children) as HTMLElement[];
          gsap.set(kids, { opacity: 0, y: 36 });
          const show = (batch: Element[]) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.07, overwrite: "auto" });
          ScrollTrigger.batch(kids, { start: "top 98%", once: true, onEnter: show });
          // Anything already scrolled past (a restored scroll position) shows at once.
          const above = kids.filter((k) => k.getBoundingClientRect().bottom < 0);
          if (above.length) gsap.set(above, { opacity: 1, y: 0 });
        }
      }

      if (finePointer()) {
        for (const el of gsap.utils.toArray<HTMLElement>("[data-magnetic]:not([data-bound])")) {
          el.dataset.bound = "";
          const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          on(el, "pointermove", ((e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
          }) as EventListener);
          on(el, "pointerleave", () => {
            xTo(0);
            yTo(0);
          });
        }
        for (const el of gsap.utils.toArray<HTMLElement>("[data-tilt]:not([data-bound])")) {
          el.dataset.bound = "";
          gsap.set(el, { transformPerspective: 900 });
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
          on(el, "pointermove", ((e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 9);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 9);
          }) as EventListener);
          on(el, "pointerleave", () => {
            rx(0);
            ry(0);
          });
        }
      }

      });
      scan();

      // Keyboard users tab ahead of the scroll: whatever takes focus, and its group, shows at once.
      on(document as unknown as Element, "focusin", ((e: FocusEvent) => {
        const t = e.target as HTMLElement;
        const group = t.closest<HTMLElement>('[data-reveal="stagger"]');
        const targets = group ? Array.from(group.children) : [t.closest<HTMLElement>('[data-reveal="up"]')].filter(Boolean);
        const pending = (targets as HTMLElement[]).filter((k) => parseFloat(getComputedStyle(k).opacity) < 1);
        if (pending.length) gsap.to(pending, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", overwrite: "auto" });
      }) as EventListener);
      let queued = 0;
      const mo = new MutationObserver(() => {
        if (queued) return;
        queued = requestAnimationFrame(() => {
          queued = 0;
          if (document.querySelector("[data-reveal]:not([data-revealed]), [data-magnetic]:not([data-bound]), [data-tilt]:not([data-bound])")) scan();
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
      off.push(() => {
        mo.disconnect();
        cancelAnimationFrame(queued);
        document.querySelectorAll("[data-bound]").forEach((e) => e.removeAttribute("data-bound"));
      });

      // Step rails: a line that fills with scroll, both ways.
      for (const el of gsap.utils.toArray<HTMLElement>("[data-scrub-line]")) {
        gsap.fromTo(el, { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 70%", end: "bottom 60%", scrub: true },
        });
      }

      // Sheets: each sticks where its bottom meets the viewport, the next one slides over it and the
      // covered one recedes. State is a pure function of scroll progress, so it scrubs both ways.
      const sheets = gsap.utils.toArray<HTMLElement>("[data-sheet]");
      const placeSheets = () => {
        for (const s of sheets) s.style.top = `${Math.min(0, window.innerHeight - s.offsetHeight)}px`;
      };
      sheets.forEach((s, i) => {
        s.style.position = "sticky";
        const next = sheets[i + 1];
        if (!next || next.parentElement !== s.parentElement) return;
        const inner = s.querySelector<HTMLElement>("[data-sheet-inner]") ?? s;
        const shade = s.querySelector<HTMLElement>("[data-sheet-shade]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
        });
        tl.fromTo(inner, { scale: 1 }, { scale: 0.95, ease: "none", transformOrigin: "50% 0%" }, 0);
        if (shade) tl.fromTo(shade, { opacity: 0 }, { opacity: 0.12, ease: "none" }, 0);
      });
      if (sheets.length) {
        placeSheets();
        on(window as unknown as Element, "resize", placeSheets);
        off.push(() => sheets.forEach((s) => s.style.removeProperty("position")));
      }

      ScrollTrigger.refresh();
      // The display face swaps in after first paint and reflows the page; trigger positions measured
      // before that sit too low (a heading near the bottom would wait for extra scroll). Re-measure.
      let live = true;
      document.fonts?.ready.then(() => live && ScrollTrigger.refresh());
      off.push(() => {
        live = false;
      });
      root.classList.add("motion-ready");
      return () => off.forEach((f) => f());
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
