"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const nav = [
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/explore", label: "Explore" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/explore?q=${encodeURIComponent(query.trim())}`);
      setMenuOpen(false);
    }
  };

  return (
    <header className="bg-card border-b border-line px-6 min-h-20 flex flex-col justify-center relative z-20">
      <div className="flex items-center justify-between gap-4 h-20">
        <Link href="/" className="text-2xl font-black tracking-tight shrink-0">
          buy<span className="text-accent">barter</span>
        </Link>

        {/* Search bar on desktop */}
        <form onSubmit={handleSearch} className="hidden md:flex items-center grow max-w-md mx-6">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for items here..."
            className="w-full bg-surface-tint border border-line rounded-bb px-4 py-2 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
          />
        </form>

        <nav className="hidden sm:flex gap-8 text-base shrink-0 items-center">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-accent font-medium">
              {n.label}
            </Link>
          ))}
          <Link
            href="/auth/login"
            aria-label="Account"
            className="h-10 w-10 rounded-full border border-line grid place-items-center shadow-bb hover:border-accent transition-colors"
          >
            <span className="h-4 w-4 rounded-full bg-ink" />
          </Link>
        </nav>

        {/* Mobile menu toggle button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="sm:hidden p-2 text-ink hover:text-accent text-2xl font-bold cursor-pointer"
        >
          {menuOpen ? "\u2715" : "\u2630"}
        </button>
      </div>

      {/* Mobile menu dropdown per Frozen UX Spec */}
      {menuOpen && (
        <div className="sm:hidden py-4 border-t border-line space-y-4">
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for items here..."
              className="w-full bg-surface-tint border border-line rounded-bb px-4 py-2 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
            />
          </form>
          <div className="flex flex-col gap-3 text-base font-medium">
            <Link href="/about-us" onClick={() => setMenuOpen(false)} className="hover:text-accent">
              About Us
            </Link>
            <Link href="/contact-us" onClick={() => setMenuOpen(false)} className="hover:text-accent">
              Contact Us
            </Link>
            <Link href="/explore" onClick={() => setMenuOpen(false)} className="hover:text-accent">
              Explore
            </Link>
            <Link href="/auth/signup" onClick={() => setMenuOpen(false)} className="hover:text-accent">
              SignUp
            </Link>
            <Link href="/auth/login" onClick={() => setMenuOpen(false)} className="hover:text-accent">
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
