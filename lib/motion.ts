"use client";
// One place that registers GSAP plugins and owns the Lenis instance. Client components import from
// here, never from "gsap/*" directly, so registration happens exactly once.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // iOS address-bar resizes must not re-measure pins.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Stop and restart page scroll around a modal sheet (Lenis when present, the body otherwise).
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

export const EASE = "expo.out";
// Flip is only needed when a sheet opens, so it loads on idle instead of in the first bundle.
let flip: Promise<typeof import("gsap/Flip").Flip> | null = null;
export function loadFlip() {
  flip ??= import("gsap/Flip").then(({ Flip }) => {
    gsap.registerPlugin(Flip);
    return Flip;
  });
  return flip;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
