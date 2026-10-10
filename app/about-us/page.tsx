import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata = {
  title: "About Us | BuyBarter",
  description:
    "Buybarter is a business that operates on the principle of exchanging goods or services for other goods or services with or without the use of physical cash (Barter Coin).",
};

// Section order and headings are frozen (frozen-ux-spec.md section 3, About Us). Every sentence is the
// live page's (read 2026-10-09) with spelling corrected; nothing is added.
const flows = [
  {
    title: "How to trade on Buybarter?",
    cta: { label: "Trade Now", href: "/auth/login" },
    steps: [
      ["Register", "Register using your details (or do it via Facebook or Google). Make sure you are entering your correct details."],
      ["Make photos of item you want to trade", "Take quality photos of the item you want to trade, as many as possible."],
      ["Hit Trade", "After uploading images of your item, write a proper description, select a befitting category, enter time of usage and item condition (make sure to be honest with the necessary details of the item to avoid failed transaction). Hit trade!"],
      ["Send item and wait for feedback", "If everything is okay after inspection of your item, you will receive a message with your Buybarter wallet updated."],
    ],
  },
  {
    title: "How to request for an item?",
    cta: { label: "Request Now", href: "/auth/login" },
    steps: [
      ["Register", "Register using your details (or do it via Facebook or Google). Make sure you are entering your correct details."],
      ["Uploading photo(s) of the item you are requesting for", "Take screenshots or pictures of the item you are requesting for."],
      ["Hit Trade", "After uploading images of your item, write a proper description, select a befitting category and item condition. Hit trade!"],
      ["Wait for feedback", "When the item is available you will be notified."],
    ],
  },
  {
    title: "How to buy from Buybarter",
    cta: { label: "Explore Items", href: "/explore" },
    steps: [
      ["Search for an item", "You can find what you need using the search bar, explore or the category option."],
      ["Add item to cart", "Add item(s) to cart and then proceed to checkout."],
      ["Checkout", "Pay up with your Barter coin. If you don't have sufficient balance you can fill your bucket using your preferred payment method on our platform."],
      ["Wait for delivery", "Item will be delivered in no time."],
    ],
  },
];

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="px-3 pt-3 sm:px-4 sm:pt-4">
          <div className="relative isolate flex min-h-[min(78svh,720px)] items-end overflow-clip rounded-bb-lg">
            <Image
              src="/img/listings/about-handshake.jpg"
              alt="Two people shaking hands across a desk"
              fill
              preload
              sizes="100vw"
              className="-z-10 object-cover"
              style={{ objectPosition: "50% 45%" }}
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_28_53/0.88),rgb(11_28_53/0.35)_45%,transparent_70%)]" />
            <div className="mx-auto w-full max-w-6xl px-5 pb-10 sm:px-6 sm:pb-14">
              <h1 data-reveal="lines" className="font-display text-(length:--bb-text-display) font-extrabold leading-[0.98] tracking-[-0.035em] text-on-dark">
                About Us
              </h1>
              <p data-reveal="up" className="mt-5 max-w-2xl text-lg leading-relaxed text-on-dark">
                Buybarter is a business that operates on the principle of exchanging goods or services for other goods or
                services with or without the use of physical cash (Barter Coin). This type of business model is often used
                by small businesses, startups, and entrepreneurs who may not have access to large amounts of cash.
              </p>
              <div data-reveal="up" className="mt-8">
                <ButtonLink href="/contact-us" size="lg" magnetic>
                  Contact Us
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-(--bb-section-y) sm:px-6">
          <h2 data-reveal="lines" className="max-w-xl font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em] text-ink">
            Mission &amp; Vision Statements
          </h2>
          <div data-reveal="stagger" className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-bb-lg border border-line bg-card p-7 shadow-bb sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">Mission</p>
              <p className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
                At Buybarter, our mission is to create a thriving online community that facilitates the exchange of goods
                and services through bartering, promoting economic and social growth.
              </p>
            </article>
            <article className="rounded-bb-lg bg-ink p-7 text-on-dark shadow-bb sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-on-dark-soft">Vision</p>
              <p className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                Our vision is to revolutionize trade by reintroducing and promoting bartering in the digital era,
                empowering individuals and businesses to trade goods, resources, skills, and surplus, also fostering a
                sustainable and interconnected global community.
              </p>
            </article>
          </div>
        </section>

        {flows.map((f, k) => (
          <section key={f.title} className={k % 2 ? "bg-card border-y border-line" : "bg-surface-tint"}>
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-(--bb-section-y) sm:px-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-[calc(var(--bb-header-h)+40px)]">
                  <p className="font-display text-sm font-bold tabular-nums text-ink-soft">0{k + 1} / 03</p>
                  <h2 data-reveal="lines" className="mt-3 font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                    {f.title}
                  </h2>
                  <ButtonLink href={f.cta.href} variant={k === 2 ? "primary" : "dark"} className="mt-8" magnetic>
                    {f.cta.label}
                  </ButtonLink>
                </div>
              </div>
              <ol className="relative lg:col-span-8">
                <span aria-hidden className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-line-strong" />
                <span aria-hidden data-scrub-line className="absolute bottom-6 left-[1.375rem] top-6 w-px origin-top bg-ink" />
                {f.steps.map(([t, d], n) => (
                  <li key={t} data-reveal="up" className="relative flex gap-6 pb-10 last:pb-0">
                    <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-line-strong bg-card font-display font-bold text-ink">
                      {n + 1}
                    </span>
                    <div className="pt-2">
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink">{t}</h3>
                      <p className="mt-2 max-w-xl leading-relaxed text-ink-soft">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
