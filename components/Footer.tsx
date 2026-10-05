import Link from "next/link";

const cols = [
  { title: "Buybarter", links: [["Explore", "/explore"], ["About Us", "/about-us"]] },
  { title: "Support", links: [["Contact Us", "/contact-us"], ["FAQ", "/#faq"]] },
  { title: "Media", links: [["Instagram", "https://instagram.com"], ["Twitter", "https://twitter.com"]] },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white px-6 py-12 mt-16 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-10 sm:grid-cols-4 mb-12">
          <div className="sm:col-span-1">
            <Link href="/" className="text-2xl font-black tracking-tight text-white block mb-3">
              buy<span className="text-accent">barter</span>
            </Link>
            <p className="text-xs text-white/60 leading-relaxed">
              Nigeria&apos;s premier modern barter and cash marketplace. Exchange value directly, save liquid cash, and trade with verified peers.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-bold text-sm uppercase tracking-wider text-white/90 mb-3">{c.title}</h4>
              <ul className="space-y-2 text-sm text-white/70">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-accent transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} BuyBarter Nigeria. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
