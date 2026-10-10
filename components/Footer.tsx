import Link from "next/link";
import { Wordmark } from "./Wordmark";

// Frozen (frozen-ux-spec.md section 2): three columns, Privacy Policy and Terms of Service under the
// tagline. Tagline, copyright line and social handles are the live site's, read 2026-10-09.
const cols = [
  { title: "Buybarter", links: [["Explore", "/explore"], ["About Us", "/about-us"]] },
  { title: "Support", links: [["Contact Us", "/contact-us"], ["FAQ", "/#faq"]] },
  {
    title: "Media",
    links: [
      ["Instagram", "https://www.instagram.com/buybarterng"],
      ["Twitter", "https://x.com/buybarterng"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-on-dark">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-10 pt-16 sm:px-6 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-6">
          <Link href="/" aria-label="BuyBarter home" className="inline-block">
            <Wordmark tone="light" className="text-[2rem]" />
          </Link>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-on-dark-soft">
            Trade your goods without the need for cash on our barter website with a convenient and secure way for
            individuals to trade. Discover a new way to exchange and connect with others. Start trading and experience
            the benefits of a cashless economy.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6 lg:col-span-6">
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="text-sm font-bold text-on-dark">{c.title}</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-on-dark-soft underline-offset-4 transition-colors hover:text-on-dark hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-white/12 px-5 py-6 text-xs text-on-dark-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © 2026 Buybarter Inc <span className="mx-2" aria-hidden>·</span> Listings shown are sample data for this redesign preview.
        </p>
        <div className="flex gap-6">
          <Link href="/privacy-policy" className="hover:text-on-dark">Privacy Policy</Link>
          <Link href="/terms-of-service" className="hover:text-on-dark">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
