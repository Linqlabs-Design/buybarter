import Link from "next/link";
import { Button } from "@/components/Button";
import { CategoryTile } from "@/components/CategoryTile";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ListingCard } from "@/components/ListingCard";
import { Marquee } from "@/components/Marquee";
import { Section } from "@/components/Section";
import { categories, tradeTile } from "@/data/categories";
import { seedSource } from "@/data/seed";

const features = ["Cost savings", "Daily Deals", "High Visibility", "Easy Accessibility"];
const benefits = ["Improve Your Cash Flow", "Get More Without Spending More", "Connect and Grow Your Network"];
const steps = ["Sign Up", "List or Browse", "Lock the Deal and proceed to payment checkout", "Deliver and Confirm"];

// Section order is frozen (frozen-ux-spec.md section 3, Home). Only the look changes.
export default async function Home() {
  const listings = await seedSource.list();
  // The hero carousel shows live listings (spec); these four have the brightest, clearest photos.
  const heroSlides = ["7", "9", "5", "10"].map((id) => listings.find((l) => l.id === id)!).filter(Boolean);
  return (
    <>
      <Marquee items={["Flash sales currently going on!!!", "Stand a chance to win N30,000 cash price."]} />
      <Header />
      <Hero slides={heroSlides} />
      <Section title="Categories">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6">
          <CategoryTile trade={tradeTile} />
          {categories.map((c) => <CategoryTile key={c.slug} category={c} />)}
        </div>
      </Section>
      <Section title="Handpicked for you">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {listings.map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>
      </Section>
      <Section title="Marketplace Features" tone="tint">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {features.map((f) => <div key={f} className="bg-card rounded-bb shadow-bb p-5 font-bold">{f}</div>)}
        </div>
      </Section>
      <Section title="Benefits">
        <div className="grid sm:grid-cols-3 gap-4">
          {benefits.map((b) => <div key={b} className="bg-card rounded-bb shadow-bb p-5 font-bold">{b}</div>)}
        </div>
        <div className="mt-6"><Link href="/auth/signup"><Button>Get Started</Button></Link></div>
      </Section>
      <Section title="How it Works" tone="tint">
        <ol className="grid sm:grid-cols-4 gap-4">
          {steps.map((s, n) => (
            <li key={s} className="bg-card rounded-bb shadow-bb p-5">
              <span className="text-accent font-black text-2xl">{n + 1}</span>
              <p className="mt-2 text-sm">{s}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Frequently Asked Questions"><Faq /></Section>
      <Section title="Got a question?">
        <p className="text-ink-soft mb-4">We are here 08:00am to 06:00pm.</p>
        <Link href="/contact-us"><Button>Contact Us</Button></Link>
      </Section>
      <p className="text-center text-sm text-ink-soft px-6">Trade your goods without the need for cash.</p>
      <Footer />
    </>
  );
}
