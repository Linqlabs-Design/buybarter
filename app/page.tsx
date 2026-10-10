import { Accessibility, BadgePercent, Eye, PiggyBank } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { CategoryTile } from "@/components/CategoryTile";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ListingCard } from "@/components/ListingCard";
import { Marquee } from "@/components/Marquee";
import { Section, SectionHead } from "@/components/Section";
import { categories, tradeTile } from "@/data/categories";
import { seedSource } from "@/data/seed";

// Section order and every heading are frozen (frozen-ux-spec.md section 3, Home). Body copy is the
// live site's (read 2026-10-09), with typos corrected and em dashes set as commas; only the look changes.
const features = [
  { icon: PiggyBank, title: "Cost savings", text: "Buybarter platform can help individuals and businesses save money by allowing them to exchange goods and services." },
  { icon: BadgePercent, title: "Daily Deals", text: "Daily deals for varieties of products at barter rates." },
  { icon: Eye, title: "High Visibility", text: "Buybarter brings your customers closer to your business." },
  { icon: Accessibility, title: "Easy Accessibility", text: "Buybarter is a company built with the people's interest in mind and we have managed to make a simple and accessible trading platform for everyone." },
];
const benefits = [
  { title: "Improve Your Cash Flow", text: "Trade your goods or services with other businesses instead of paying cash. Get what you need while keeping your money for other important things." },
  { title: "Get More Without Spending More", text: "With a trade by barter website, businesses and individuals can access a wider range of products and services than they might be able to afford with cash." },
  { title: "Connect and Grow Your Network", text: "Join a community where you can trade, collaborate, and build lasting relationships with others in your industry, all while growing your business." },
];
const steps = [
  { title: "Sign Up and Set Up Your Profile", text: "Create your free account using your phone number, email, or sign up with Google. Complete your profile and verify your contact details for a safer buying and selling experience." },
  { title: "List Your Product or Browse the Marketplace", text: "Want to sell? Post your item with clear photos, price, and details. Want to buy? Browse categories, search by keyword, and discover real deals from verified users near you." },
  { title: "Lock the Deal and proceed to payment checkout", text: "Keep adding items you want to your cart and check out to make payment when done shopping." },
  { title: "Deliver and Confirm the Sale", text: "With our flexible delivery options, buyers and vendors agree on pickup or shipping. Once payment is confirmed, the item is released for delivery." },
];

export default async function Home() {
  const listings = await seedSource.list();
  // The hero carousel shows live listings (spec); these four have the brightest, clearest photos.
  const heroSlides = ["7", "9", "5", "10"].map((id) => listings.find((l) => l.id === id)!).filter(Boolean);

  return (
    <>
      <Marquee items={["Flash sales currently going on!!!", "Stand a chance to win N30,000 cash price."]} />
      <Header />
      <main>
        <Hero slides={heroSlides} />

        <Section title="Categories">
          <div data-reveal="stagger" className="grid grid-cols-3 gap-x-2 gap-y-1 sm:grid-cols-4 lg:grid-cols-6">
            <CategoryTile trade={tradeTile} />
            {categories.map((c) => (
              <CategoryTile key={c.slug} category={c} />
            ))}
          </div>
        </Section>

        <Section title="Handpicked for you" tone="card" className="border-y border-line">
          <div data-reveal="stagger" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {listings.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </Section>

        {/* Features, Benefits, How it Works: three sheets that stack as you scroll. */}
        <div className="relative">
          <section data-sheet className="relative z-[1] bg-surface">
            <div data-sheet-inner className="mx-auto max-w-6xl px-5 py-(--bb-section-y) sm:px-6">
              <SectionHead eyebrow="Marketplace" title="Features" />
              <div data-reveal="stagger" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {features.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex flex-col gap-4 rounded-bb border border-line bg-card p-6 shadow-bb">
                    <span className="grid size-12 place-items-center rounded-full bg-surface-tint text-ink">
                      <Icon aria-hidden className="size-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink">{title}</h3>
                    <p className="text-sm leading-relaxed text-ink-soft">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div data-sheet-shade aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
          </section>

          <section data-sheet className="relative z-[2] -mt-8 rounded-t-bb-lg bg-surface-tint shadow-[0_-24px_48px_-24px_rgb(11_28_53/0.18)]">
            <div data-sheet-inner className="mx-auto max-w-6xl px-5 py-(--bb-section-y) sm:px-6">
              <SectionHead title="Benefits" action={<ButtonLink href="/auth/signup" magnetic>Get Started</ButtonLink>} />
              <ol data-reveal="stagger" className="grid gap-4 lg:grid-cols-3">
                {benefits.map(({ title, text }, n) => (
                  <li key={title} className="flex flex-col gap-3 rounded-bb border border-line bg-card p-6 shadow-bb sm:p-7">
                    <span className="font-display text-sm font-bold tabular-nums text-ink-soft">0{n + 1}</span>
                    <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink">{title}</h3>
                    <p className="leading-relaxed text-ink-soft">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div data-sheet-shade aria-hidden className="pointer-events-none absolute inset-0 rounded-t-bb-lg bg-ink opacity-0" />
          </section>

          <section data-sheet className="relative z-[3] -mt-8 rounded-t-bb-lg bg-ink text-on-dark shadow-[0_-24px_48px_-24px_rgb(11_28_53/0.35)]">
            <div data-sheet-inner className="mx-auto max-w-6xl px-5 py-(--bb-section-y) sm:px-6">
              <SectionHead title="How it Works" dark />
              <ol data-reveal="stagger" className="grid gap-px overflow-clip rounded-bb border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map(({ title, text }, n) => (
                  <li key={title} className="flex flex-col gap-3 bg-ink p-6 sm:p-7">
                    <span className="grid size-11 place-items-center rounded-full bg-accent font-display text-lg font-extrabold text-on-accent">
                      {n + 1}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight">{title}</h3>
                    <p className="text-sm leading-relaxed text-on-dark-soft">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>

        <section id="faq" className="scroll-mt-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-(--bb-section-y) sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 data-reveal="lines" className="font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                Frequently Asked Questions
              </h2>
              <ButtonLink href="/about-us" variant="ghost" className="mt-6">
                More FAQ&apos;s
              </ButtonLink>
            </div>
            <div className="lg:col-span-8">
              <Faq />
            </div>
          </div>
        </section>

        <section className="px-5 pb-(--bb-section-y) sm:px-6">
          <div
            className="relative mx-auto flex max-w-6xl flex-col gap-6 overflow-clip rounded-bb-lg bg-surface-tint p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="max-w-xl">
              <h2 data-reveal="lines" className="font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                Got a question?
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                If you have any questions about trading your items, please reach out to our team. You can reach us from
                08:00am to 06:00pm by email or phone.
              </p>
            </div>
            <ButtonLink href="/contact-us" size="lg" magnetic className="self-start lg:self-auto">
              Contact Us
            </ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
