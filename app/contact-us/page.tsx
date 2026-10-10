import { Mail, MapPin, Phone } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = { title: "Contact Us | BuyBarter" };

// Frozen order (frozen-ux-spec.md section 3, Contact Us). Contact details and copy are the live page's.
const info = [
  { icon: Phone, label: "Phone", value: "+234 907 337 3353", href: "tel:+2349073373353" },
  { icon: Mail, label: "Email", value: "support@buybarter.co", href: "mailto:support@buybarter.co" },
  { icon: MapPin, label: "Address", value: "VGC, Lekki, Lagos, Nigeria 23401" },
];

export default function ContactUsPage() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-(--bb-section-y) pt-12 sm:px-6 sm:pt-16">
        <h1 data-reveal="lines" className="font-display text-(length:--bb-text-display) font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
          Contact Us
        </h1>
        <p data-reveal="up" className="mt-4 text-lg text-ink-soft">Any Questions? Write us a message</p>

        <ul data-reveal="stagger" className="mt-10 grid gap-3 sm:grid-cols-3">
          {info.map(({ icon: Icon, label, value, href }) => {
            const body = (
              <>
                <span className="grid size-11 place-items-center rounded-full bg-surface-tint text-ink">
                  <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{label}</span>
                  <span className="mt-0.5 block font-bold text-ink">{value}</span>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a href={href} className="flex h-full items-center gap-4 rounded-bb border border-line bg-card p-5 shadow-bb transition-colors hover:border-ink">{body}</a>
                ) : (
                  <div className="flex h-full items-center gap-4 rounded-bb border border-line bg-card p-5 shadow-bb">{body}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-12 grid gap-10 overflow-clip rounded-bb-lg border border-line bg-card shadow-bb lg:grid-cols-12 lg:gap-0">
          <div className="bg-ink px-7 py-10 text-on-dark sm:px-10 lg:col-span-5 lg:py-14">
            <h2 data-reveal="lines" className="font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em]">
              How can we help?
            </h2>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-on-dark-soft">
              Fill the form and we will get back to you as soon as we can.
            </p>
          </div>
          <div className="px-5 pb-10 sm:px-10 lg:col-span-7 lg:py-14">
            <ContactForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
