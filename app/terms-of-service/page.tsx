import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata = {
  title: "Terms of Service | BuyBarter",
  description:
    "Terms of Service for BuyBarter Nigeria. Conditions governing marketplace participation, Barter Coins, and trading rules.",
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />

      <main className="grow max-w-4xl mx-auto px-6 py-12 w-full">
        <div className="mb-8 border-b border-line pb-6">
          <span className="text-xs font-black uppercase tracking-wider text-accent mb-1 block">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-ink tracking-tight mb-2">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-ink-soft">
            Effective Date: September 2026 · Governing Law: Lagos State, Federal Republic of Nigeria
          </p>
        </div>

        <div className="prose prose-neutral max-w-none text-ink-soft space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">1. Acceptance of Terms</h2>
            <p>
              By accessing BuyBarter (buybarter.com.ng / buybarter.co), creating an Individual, Business, or
              Marketing account, or executing any trade or sale, you agree to be bound by these Terms of Service.
              If you do not agree, do not use the platform.
            </p>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">2. Community Verification & Access Fee</h2>
            <p>
              To eliminate bad actors and guarantee high-standard counterparties, BuyBarter requires account
              registration and a mandatory one-time platform verification fee. This fee is non-refundable once
              verification screening commences. Members must provide accurate, verifiable identity details.
            </p>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">3. Barter Coin Economy & Wallet Rules</h2>
            <p>
              BuyBarter facilitates transactions through liquid cash as well as our internal Barter Coin economy:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>
                <strong className="text-ink">Barter Coin Utility:</strong> Barter Coins represent internal
                exchange units used to balance trades, acquire catalog items, and measure transferred asset value.
              </li>
              <li>
                <strong className="text-ink">Bucket Top-Up:</strong> When wallet balance is insufficient to
                complete a trade or item acquisition, users may fill their bucket with fiat Naira (NGN) via
                authorized payment channels.
              </li>
              <li>
                <strong className="text-ink">No Speculative Token:</strong> Barter Coins are non-interest-bearing
                platform credits designed solely for goods/services exchange on BuyBarter.
              </li>
            </ul>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">4. Listing Accuracy & Prohibited Items</h2>
            <p>
              Traders must accurately state item condition (New, Open Box, Like New, Fair), usage duration, and
              true photographic condition. Users are strictly prohibited from listing stolen property, counterfeit
              merchandise, firearms, controlled pharmaceuticals, or items prohibited under Nigerian federal law.
            </p>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">5. Safe Handover & Dispute Resolution</h2>
            <p>
              Members agree to conduct in-person physical inspections in safe, public locations (e.g. verified
              hubs or daytime commercial venues) before confirming handover. In the event of a trade dispute,
              BuyBarter mediation may review offer records and message threads. Disputes unresolved through
              platform mediation are subject to the exclusive jurisdiction of the courts of Lagos State, Nigeria.
            </p>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">6. Contact Information</h2>
            <p className="font-medium text-ink text-sm">
              Support Desk: <a href="mailto:support@buybarter.co" className="text-accent underline">support@buybarter.co</a>
              <br />
              Telephone: +234 907 337 3353
              <br />
              Physical Office: VGC, Lekki, Lagos, Nigeria 23401
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
