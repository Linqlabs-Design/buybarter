import Link from "next/link";

const cols = [
  { title: "Buybarter", links: [["Explore", "/explore"], ["About Us", "/about-us"]] },
  { title: "Support", links: [["Contact Us", "/contact-us"], ["FAQ", "/about-us"]] },
  { title: "Media", links: [["Instagram", "#"], ["Twitter", "#"]] },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white px-6 py-10 mt-16">
      <div className="grid gap-8 sm:grid-cols-3 max-w-5xl mx-auto">
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="font-bold mb-3">{c.title}</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-xs text-white/50 text-center mt-10">Placeholder footer, redesign scaffold</p>
    </footer>
  );
}
