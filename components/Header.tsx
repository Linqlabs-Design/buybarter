"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleUserRound, Menu, X } from "lucide-react";
import { EASE, gsap, lockScroll, prefersReducedMotion, useGSAP } from "@/lib/motion";
import { Wordmark } from "./Wordmark";

// Frozen (frozen-ux-spec.md section 2): logo, About Us, Contact Us, Explore, account icon to /auth/login.
// Mobile menu destinations and order are frozen too; how it opens and closes is ours.
const nav = [
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/explore", label: "Explore" },
];
const mobileNav = [...nav, { href: "/auth/signup", label: "SignUp" }, { href: "/auth/login", label: "Login" }];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Where the header really ends when the menu opens: below the flash-sale strip at the top of the
  // page, at --bb-header-h once the header has stuck. A fixed 72 px covered half the header.
  const [menuTop, setMenuTop] = useState(0);
  const bar = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes (back/forward included), without an effect.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  useGSAP(
    () => {
      if (!open || !panel.current || prefersReducedMotion()) return;
      gsap.from(panel.current, { autoAlpha: 0, duration: 0.35, ease: "power2.out" });
      gsap.from(panel.current.querySelectorAll("[data-menu-item]"), {
        yPercent: 110,
        duration: 0.8,
        ease: EASE,
        stagger: 0.05,
        delay: 0.05,
      });
    },
    { dependencies: [open] },
  );

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      ref={bar}
      data-scrolled={scrolled || undefined}
      className="site-header sticky top-0 z-40 h-(--bb-header-h) border-b border-transparent transition-[border-color] duration-300 data-scrolled:border-line"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-6">
        <Link href="/" aria-label="BuyBarter home" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden sm:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className="relative rounded-pill px-4 py-2 text-[0.95rem] font-bold text-ink transition-colors hover:bg-surface-tint aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/auth/login"
          aria-label="Account"
          className="hidden sm:grid size-11 place-items-center rounded-full border border-line bg-card text-ink shadow-bb transition-colors hover:border-ink"
        >
          <CircleUserRound aria-hidden className="size-5" strokeWidth={1.75} />
        </Link>

        <button
          ref={toggle}
          type="button"
          onClick={() => {
            if (!open) setMenuTop(Math.max(0, bar.current?.getBoundingClientRect().bottom ?? 0));
            setOpen((o) => !o);
          }}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="sm:hidden grid size-11 place-items-center rounded-full border border-line bg-card text-ink"
        >
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </button>
      </div>

      {open && (
        <div
          ref={panel}
          id="mobile-menu"
          style={{ top: menuTop }}
          className="sm:hidden fixed inset-x-0 bottom-0 z-40 bg-surface px-5 pb-10 pt-6 flex flex-col"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {mobileNav.map((n) => (
              <span key={n.href} className="overflow-clip border-b border-line">
                <Link
                  data-menu-item
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-3xl font-bold tracking-tight text-ink aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                >
                  {n.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
