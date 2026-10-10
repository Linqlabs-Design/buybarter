"use client";
import { useEffect, useId, useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { EASE, gsap, loadFlip, lockScroll, prefersReducedMotion, useGSAP } from "@/lib/motion";

/*
  The one modal surface: a bottom sheet on phones, a centred card from sm up. It springs out of
  the control that opened it (GSAP Flip from `origin`), closes on Esc, the scrim or the close
  button, traps Tab, returns focus to the opener and pauses page scroll while open.
*/
export function Sheet({
  open,
  onClose,
  title,
  eyebrow,
  origin,
  children,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: ReactNode;
  origin?: RefObject<HTMLElement | null>;
  children: ReactNode;
  size?: "md" | "lg";
}) {
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const titleId = useId();

  const close = () => {
    if (closing.current) return;
    const p = panel.current;
    if (!p || prefersReducedMotion()) return onClose();
    closing.current = true;
    gsap.to(scrim.current, { autoAlpha: 0, duration: 0.25 });
    gsap.to(p, { y: 28, autoAlpha: 0, duration: 0.25, ease: "power2.in", onComplete: onClose });
  };

  useGSAP(
    () => {
      if (!open) return;
      closing.current = false;
      const p = panel.current!;
      if (prefersReducedMotion()) return;
      gsap.from(scrim.current, { autoAlpha: 0, duration: 0.3 });
      const o = origin?.current;
      if (o) {
        // Hold the panel hidden for the frame or two Flip may still be loading.
        gsap.set(p, { autoAlpha: 0 });
        loadFlip().then((Flip) => {
          if (!panel.current) return;
          const id = `sheet-${titleId}`;
          // Flip matches the opener and the panel by data-flip-id: the panel grows out of the button.
          o.setAttribute("data-flip-id", id);
          p.setAttribute("data-flip-id", id);
          const state = Flip.getState(o);
          gsap.set(p, { autoAlpha: 1 });
          Flip.from(state, { targets: p, duration: 0.75, ease: EASE, scale: true, absolute: false });
          o.removeAttribute("data-flip-id");
        });
      } else {
        gsap.from(p, { yPercent: 12, autoAlpha: 0, duration: 0.6, ease: EASE });
      }
      gsap.from(p.querySelectorAll("[data-sheet-body] > *"), { autoAlpha: 0, duration: 0.45, stagger: 0.04, delay: 0.18 });
    },
    { dependencies: [open] },
  );

  // Fetch Flip while the browser is idle, so the first open does not wait for it.
  useEffect(() => {
    if (!origin || prefersReducedMotion()) return;
    const idle = window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1200));
    idle(() => void loadFlip());
  }, [origin]);

  useEffect(() => {
    if (!open) return;
    const opener = (document.activeElement as HTMLElement) ?? null;
    lockScroll(true);
    const first = panel.current?.querySelector<HTMLElement>("input, textarea, select, button:not([data-close]), a[href]");
    (first ?? panel.current)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
      if (e.key === "Tab" && panel.current) {
        const f = Array.from(
          panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'),
        );
        if (!f.length) return;
        const [a, z] = [f[0], f[f.length - 1]];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      opener?.focus?.();
    };
    // close is stable for the life of an open sheet
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div ref={scrim} className="absolute inset-0 bg-ink/45 frost" onClick={close} aria-hidden />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative max-h-[92dvh] w-full overflow-y-auto rounded-t-bb-lg bg-card shadow-bb-lg outline-none sm:rounded-bb-lg ${
          size === "lg" ? "sm:max-w-xl" : "sm:max-w-md"
        }`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-card/92 px-5 pb-4 pt-5 frost sm:px-7 sm:pt-6">
          <div>
            {eyebrow && <div className="mb-1.5">{eyebrow}</div>}
            <h2 id={titleId} className="font-display text-2xl font-bold tracking-tight text-ink">
              {title}
            </h2>
          </div>
          <button
            type="button"
            data-close
            onClick={close}
            aria-label="Close"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div data-sheet-body className="px-5 pb-6 pt-5 sm:px-7 sm:pb-7">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
