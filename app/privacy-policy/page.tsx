import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata = {
  title: "Privacy Policy | BuyBarter",
  description:
    "Privacy Policy for BuyBarter Nigeria. Learn how we protect, handle, and secure your personal and trading data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />

      <main className="grow max-w-4xl mx-auto px-6 py-12 w-full">
        <div className="mb-8 border-b border-line pb-6">
          <span className="text-xs font-black uppercase tracking-wider text-accent mb-1 block">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-ink tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-ink-soft">
            Last Updated: September 2026 · Compliant with the Nigeria Data Protection Act (NDPA) and NDPR
          </p>
        </div>

        <div className="prose prose-neutral max-w-none text-ink-soft space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">1. Information We Collect</h2>
            <p>
              BuyBarter operates an exchange and marketplace connecting buyers, sellers, and barter partners.
              To maintain a trusted platform, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>
                <strong className="text-ink">Account Profile Information:</strong> Full name, verified email
                address, phone number, and physical city/state in Nigeria.
              </li>
              <li>
                <strong className="text-ink">Identity & Verification Records:</strong> Business verification
                documents for Business accounts and KYC records required for platform access.
              </li>
              <li>
                <strong className="text-ink">Listing & Transaction Telemetry:</strong> Photographs, item
                condition specifications, trade preferences, trade threads, and Barter Coin ledger logs.
              </li>
            </ul>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">2. How We Use Your Data</h2>
            <p>We process personal data strictly for legitimate operational purposes:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>Facilitating item requests, barter matching, and counter-offer negotiation threads.</li>
              <li>Enforcing one-time community verification and fraud detection across all account tiers.</li>
              <li>Maintaining Barter Coin wallet balances and processing escrow/bucket top-up records.</li>
              <li>
                Revealing verified contact information exclusively when counter-parties mutually agree to trade.
              </li>
            </ul>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">3. Information Sharing and Disclosure</h2>
            <p>
              We do not sell, rent, or trade your personal data to external advertisers. Seller contact info
              (phone/WhatsApp) is only revealed through authenticated actions with verified members. We may
              disclose information if required by Nigerian statutory authorities or judicial warrants.
            </p>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">4. Data Security & Storage</h2>
            <p>
              All traffic between your browser and BuyBarter is encrypted via TLS 1.3. User credentials, password
              hashes, and financial transaction references are securely stored in hardened infrastructure.
            </p>
          </section>

          <section className="bg-card border border-line rounded-bb p-6 shadow-bb space-y-3">
            <h2 className="text-lg font-bold text-ink">5. Contact Our Data Protection Officer</h2>
            <p>
              If you wish to request data correction, export, or deletion under NDPA provisions, please contact us:
            </p>
            <p className="font-medium text-ink text-sm">
              Email: <a href="mailto:support@buybarter.co" className="text-accent underline">support@buybarter.co</a>
              <br />
              Address: VGC, Lekki, Lagos, Nigeria 23401
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
