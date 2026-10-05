import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Section } from "@/components/Section";

export const metadata = {
  title: "About Us | BuyBarter",
  description:
    "Learn about BuyBarter, Nigeria's premier barter and cash marketplace powered by the Barter Coin economy.",
};

const tradeSteps = [
  {
    step: 1,
    title: "Create Account",
    text: "Register your verified individual, business, or marketing account with secure authentication.",
  },
  {
    step: 2,
    title: "Photograph Your Item",
    text: "Take clear photos showing the current condition and authentic details of what you wish to exchange.",
  },
  {
    step: 3,
    title: "Hit Trade & Specify Details",
    text: "Upload your photos, select category, write description, and state usage time and exact condition.",
  },
  {
    step: 4,
    title: "Wallet Updated with Barter Coins",
    text: "Receive notifications when verified and matched; once traded, your BuyBarter wallet is updated with Barter Coins.",
  },
];

const requestSteps = [
  {
    step: 1,
    title: "Log In",
    text: "Sign in to your verified BuyBarter profile to access the community request desk.",
  },
  {
    step: 2,
    title: "Upload Wanted Item Visual",
    text: "Upload a screenshot, reference photo, or spec sheet of the exact product or service you need.",
  },
  {
    step: 3,
    title: "State Preferences",
    text: "Hit Trade and specify desired category, acceptable condition range, and what you are willing to exchange.",
  },
  {
    step: 4,
    title: "Get Matched",
    text: "Our matching engine alerts traders who hold what you seek, notifying you as soon as an offer is available.",
  },
];

const buySteps = [
  {
    step: 1,
    title: "Discover Listings",
    text: "Search via our catalog or filter by category to find high-grade verified items across Nigeria.",
  },
  {
    step: 2,
    title: "Select & Add to Cart",
    text: "Review verified seller specifications, inspection details, and add items directly to your cart.",
  },
  {
    step: 3,
    title: "Pay with Barter Coins or Fill Bucket",
    text: "Pay up with your Barter Coin balance. If you don't have sufficient balance, fill your bucket using your preferred payment method.",
  },
  {
    step: 4,
    title: "Confirm & Receive",
    text: "Lock the deal, confirm delivery or secure pickup, and confirm receipt once your item arrives in hand.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />

      {/* 2. Full-bleed Hero Image per Frozen UX Spec */}
      <section className="relative w-full min-h-[380px] sm:min-h-[440px] flex items-center justify-center text-white px-6 py-16 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1600&auto=format&fit=crop&q=80"
          alt="BuyBarter Community Marketplace"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/60" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block text-xs font-black uppercase tracking-widest bg-accent text-white px-3 py-1 rounded-full">
            Modern Alternative Economy
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
            ABOUT US
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed font-normal">
            BuyBarter is Nigeria&apos;s all-in-one community marketplace where buyers and sellers exchange
            goods, services, and cash with confidence. Built on our proprietary{" "}
            <strong className="text-white font-bold">Barter Coin</strong> economy, members can turn unused
            assets into productive purchasing power, maintain liquidity, and trade with verified peers across
            the nation.
          </p>
          <div className="pt-2">
            <Link href="/contact-us">
              <Button variant="solid" className="px-8 py-3 text-base shadow-lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision Statements */}
      <Section title="Mission & Vision Statements" tone="plain">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-surface border border-line rounded-bb p-8 shadow-bb">
            <div className="w-12 h-12 rounded-full bg-accent-tint flex items-center justify-center text-accent font-black text-xl mb-5">
              M
            </div>
            <h3 className="text-xl font-black text-ink mb-3">Our Mission</h3>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              To democratize commerce across Nigeria and Africa by enabling seamless, trusted direct exchanges
              of goods and services. We empower individuals, entrepreneurs, and families to unlock the latent
              economic value stored in their possessions without depending entirely on scarce liquid cash.
            </p>
          </div>

          <div className="bg-surface border border-line rounded-bb p-8 shadow-bb">
            <div className="w-12 h-12 rounded-full bg-accent-tint flex items-center justify-center text-accent font-black text-xl mb-5">
              V
            </div>
            <h3 className="text-xl font-black text-ink mb-3">Our Vision</h3>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              To become Africa&apos;s premier decentralized barter ecosystem—fostering sustainable consumption,
              eradicating cash-flow bottlenecks for small businesses, and establishing a trusted Barter Coin
              infrastructure that powers millions of equitable trades every day.
            </p>
          </div>
        </div>
      </Section>

      {/* 4. How to trade on Buybarter? */}
      <Section title="How to trade on Buybarter?" tone="tint">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm sm:text-base text-ink-soft mb-8 text-center max-w-2xl mx-auto">
            Trade items directly with verified community members and have your BuyBarter wallet credited upon completion.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tradeSteps.map((s) => (
              <div
                key={s.step}
                className="bg-card rounded-bb border border-line p-6 shadow-bb flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-accent text-white font-black flex items-center justify-center text-lg mb-4">
                    {s.step}
                  </div>
                  <h4 className="font-bold text-ink mb-2 text-base">{s.title}</h4>
                  <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/explore">
              <Button variant="solid" className="px-8 py-3">
                Trade Now
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* 5. How to request for an item? */}
      <Section title="How to request for an item?" tone="plain">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm sm:text-base text-ink-soft mb-8 text-center max-w-2xl mx-auto">
            Can&apos;t find what you need? Post a request into our exchange stream and let members bring the item to you.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {requestSteps.map((s) => (
              <div
                key={s.step}
                className="bg-surface rounded-bb border border-line p-6 shadow-bb flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-ink text-white font-black flex items-center justify-center text-lg mb-4">
                    {s.step}
                  </div>
                  <h4 className="font-bold text-ink mb-2 text-base">{s.title}</h4>
                  <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/explore">
              <Button variant="ghost" className="px-8 py-3">
                Request Now
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* 6. How to buy from Buybarter */}
      <Section title="How to buy from Buybarter" tone="tint">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm sm:text-base text-ink-soft mb-8 text-center max-w-2xl mx-auto">
            Enjoy full flexibility with Barter Coins or fiat top-ups when acquiring high-demand items.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {buySteps.map((s) => (
              <div
                key={s.step}
                className="bg-card rounded-bb border border-line p-6 shadow-bb flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-accent text-white font-black flex items-center justify-center text-lg mb-4">
                    {s.step}
                  </div>
                  <h4 className="font-bold text-ink mb-2 text-base">{s.title}</h4>
                  <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/explore">
              <Button variant="solid" className="px-8 py-3">
                Explore Items
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* 7. Closing tagline paragraph (identical text to Home per spec) */}
      <div className="py-12 px-6 text-center">
        <p className="text-sm sm:text-base text-ink-soft max-w-2xl mx-auto leading-relaxed">
          Trade your goods without the need for cash. Connect with a vibrant community of traders and
          experience seamless bartering.
        </p>
      </div>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
}
