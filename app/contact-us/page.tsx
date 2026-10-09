"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />

      <main className="grow max-w-6xl mx-auto px-6 py-12 w-full">
        {/* 2. Heading & Subline per Frozen UX Spec */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-accent mb-2 block">
            Support & Inquiries
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink tracking-tight mb-3">
            Contact Us
          </h1>
          <p className="text-base text-ink-soft">
            Any Questions? Write us a message. We are here to assist with trades, verifications, and platform support.
          </p>
        </div>

        {/* 3. A 3-item info row per Frozen UX Spec */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          <div className="bg-card border border-line rounded-bb p-6 shadow-bb flex items-start gap-4 hover:border-accent transition-colors">
            <div className="w-12 h-12 rounded-full bg-accent-tint text-accent flex items-center justify-center shrink-0 text-xl font-bold">
              📞
            </div>
            <div>
              <p className="text-xs uppercase font-bold text-ink-soft tracking-wider mb-1">Phone Number</p>
              <a
                href="tel:+2349073373353"
                className="text-base font-bold text-ink hover:text-accent transition-colors block"
              >
                +234 907 337 3353
              </a>
              <p className="text-xs text-ink-soft mt-1">Mon - Sat (08:00am - 06:00pm)</p>
            </div>
          </div>

          <div className="bg-card border border-line rounded-bb p-6 shadow-bb flex items-start gap-4 hover:border-accent transition-colors">
            <div className="w-12 h-12 rounded-full bg-accent-tint text-accent flex items-center justify-center shrink-0 text-xl font-bold">
              ✉️
            </div>
            <div>
              <p className="text-xs uppercase font-bold text-ink-soft tracking-wider mb-1">Email Address</p>
              <a
                href="mailto:support@buybarter.co"
                className="text-base font-bold text-ink hover:text-accent transition-colors block"
              >
                support@buybarter.co
              </a>
              <p className="text-xs text-ink-soft mt-1">24-hour response turnaround</p>
            </div>
          </div>

          <div className="bg-card border border-line rounded-bb p-6 shadow-bb flex items-start gap-4 hover:border-accent transition-colors">
            <div className="w-12 h-12 rounded-full bg-accent-tint text-accent flex items-center justify-center shrink-0 text-xl font-bold">
              📍
            </div>
            <div>
              <p className="text-xs uppercase font-bold text-ink-soft tracking-wider mb-1">Office Location</p>
              <p className="text-base font-bold text-ink">VGC, Lekki, Lagos</p>
              <p className="text-xs text-ink-soft mt-1">Nigeria 23401</p>
            </div>
          </div>
        </div>

        {/* 4. Two-column section per Frozen UX Spec */}
        <div className="grid lg:grid-cols-12 gap-12 items-start bg-card border border-line rounded-bb p-8 sm:p-12 shadow-bb">
          {/* Left Column: How can we help? copy plus support details */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-black uppercase tracking-wider text-accent bg-accent-tint px-3 py-1 rounded-full">
              Prompt Support
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-ink tracking-tight">
              How can we help?
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              Whether you need guidance creating your first barter listing, have questions about Barter Coins
              and wallet top-ups, or require assistance verifying your business identity, our dedicated Lagos team
              is ready to assist.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 p-4 bg-surface rounded-bb border border-line">
                <span className="text-accent font-black text-lg">✓</span>
                <div>
                  <h4 className="font-bold text-sm text-ink">Fast Trade Resolution</h4>
                  <p className="text-xs text-ink-soft">Direct support with trade offers and seller contact reveal.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-surface rounded-bb border border-line">
                <span className="text-accent font-black text-lg">✓</span>
                <div>
                  <h4 className="font-bold text-sm text-ink">Account Verification</h4>
                  <p className="text-xs text-ink-soft">
                    Help with Individual, Business, and Marketing tier onboarding.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-accent-tint/50 rounded-bb border border-accent/20 text-xs text-ink-soft leading-relaxed">
              Operating hours: <strong>08:00am - 06:00pm West Africa Time (WAT)</strong>. For critical trade disputes,
              please include your trade ID or listing URL in your message.
            </div>
          </div>

          {/* Right Column: Contact form per Frozen UX Spec */}
          <div className="lg:col-span-7 bg-surface border border-line rounded-bb p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-accent-tint text-accent rounded-full flex items-center justify-center text-3xl mx-auto">
                  ✓
                </div>
                <h3 className="text-2xl font-black text-ink">Message Sent!</h3>
                <p className="text-sm text-ink-soft max-w-md mx-auto">
                  Thank you for reaching out to BuyBarter. Our support team at VGC Lekki has received your message
                  and will respond via email or phone within 24 hours.
                </p>
                <div className="pt-4">
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", message: "" });
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-ink">Send us a message</h3>

                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Taiwo Aloba"
                    className="w-full bg-card border border-line rounded-bb px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. taiwo@example.com"
                      className="w-full bg-card border border-line rounded-bb px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                      Phone Number <span className="text-accent">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+234 800 000 0000"
                      className="w-full bg-card border border-line rounded-bb px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry, trade question, or how we can assist you..."
                    className="w-full bg-card border border-line rounded-bb px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft focus:outline-accent resize-none"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full py-3 text-base font-bold"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
