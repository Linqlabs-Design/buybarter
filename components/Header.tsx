import Link from "next/link";

const nav = [
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/explore", label: "Explore" },
];

// Frozen: logo, three links, account. Nothing added.
export function Header() {
  return (
    <header className="bg-card border-b border-line px-6 h-20 flex items-center justify-between">
      <Link href="/" className="text-2xl font-black tracking-tight">
        buy<span className="text-accent">barter</span>
      </Link>
      <nav className="hidden sm:flex gap-8 text-base">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="hover:text-accent">
            {n.label}
          </Link>
        ))}
      </nav>
      <Link href="/auth/login" aria-label="Account" className="h-10 w-10 rounded-full border border-line grid place-items-center shadow-bb">
        <span className="h-4 w-4 rounded-full bg-ink" />
      </Link>
    </header>
  );
}
