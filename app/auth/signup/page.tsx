"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

type AccountType = "individual" | "business" | "marketing";

const accountTypes: { id: AccountType; label: string; desc: string; icon: string }[] = [
  {
    id: "individual",
    label: "Individual",
    desc: "Personal trades, pre-owned swaps, and direct consumer barter",
    icon: "👤",
  },
  {
    id: "business",
    label: "Business",
    desc: "Commercial excess inventory, corporate equipment, and B2B exchange",
    icon: "🏢",
  },
  {
    id: "marketing",
    label: "Marketing",
    desc: "Brand collaborations, promotional trade campaigns, and partner media",
    icon: "📣",
  },
];

export default function SignUpPage() {
  const [accountType, setAccountType] = useState<AccountType>("individual");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Registering account... One-time verification fee will follow.");
    setTimeout(() => {
      setStatus("Account registered successfully in demo mode! Welcome to BuyBarter.");
      setTimeout(() => {
        window.location.href = "/explore";
      }, 1000);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />

      <main className="grow flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-5xl bg-card border border-line rounded-bb shadow-bb overflow-hidden grid md:grid-cols-12 min-h-[640px]">
          {/* Left Column: Dark panel per Frozen UX Spec */}
          <div className="md:col-span-5 bg-ink text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden order-last md:order-first">
            <div className="relative z-10 space-y-6">
              <span className="text-xs font-black uppercase tracking-widest text-accent">
                Verified Community
              </span>
              <h2 className="text-3xl font-black text-white tracking-tight leading-snug">
                Unlock Your Exclusive Bartering Community
              </h2>
              <p className="text-sm text-white/80 leading-relaxed font-normal">
                Join a secure, verified marketplace where buyers and sellers connect to barter goods and
                services with confidence.{" "}
                <strong className="text-white font-bold">
                  A one-time access fee helps us keep the platform trusted and high-quality for everyone.
                </strong>
              </p>

              <div className="pt-4 border-t border-white/10 space-y-3 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <span className="text-accent font-black">✓</span> 100% verified traders & fraud screening
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent font-black">✓</span> Barter Coin wallet on active registration
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent font-black">✓</span> Direct negotiation with item owners
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-8 mt-6 border-t border-white/10">
              <p className="text-xs text-white/60 mb-3">Already have an account?</p>
              <Link href="/auth/login">
                <Button
                  variant="ghost"
                  className="w-full border-white/20 text-white hover:bg-white/10"
                >
                  Log In
                </Button>
              </Link>
            </div>

            {/* Subtle decorative glow */}
            <div className="absolute -top-16 -left-16 w-48 h-48 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* Right Column: Create Account & Account Type per Frozen UX Spec */}
          <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
            <div className="mb-6">
              <span className="text-xs font-black uppercase tracking-wider text-accent mb-1 block">
                Get Started
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-ink tracking-tight">
                Create Account
              </h1>
            </div>

            {/* Sign up with Google button per Frozen UX Spec */}
            <button
              type="button"
              onClick={() => alert("Google OAuth: External integration ready.")}
              className="w-full border border-line hover:border-ink rounded-bb py-3 px-4 flex items-center justify-center gap-3 text-sm font-bold text-ink transition-colors bg-surface shadow-bb"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              Sign up with Google
            </button>

            {/* Divider per Frozen UX Spec */}
            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-line" />
              </div>
              <span className="relative bg-card px-4 text-xs uppercase tracking-wider text-ink-soft font-bold">
                or
              </span>
            </div>

            {status && (
              <div className="mb-4 p-3 bg-accent-tint text-accent text-xs font-bold rounded-bb">
                {status}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Select Account Type heading & 3 types per Frozen UX Spec */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-2">
                  Select Account Type
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {accountTypes.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setAccountType(type.id)}
                      className={`p-3 rounded-bb border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        accountType === type.id
                          ? "border-accent bg-accent-tint/40 ring-1 ring-accent"
                          : "border-line bg-surface hover:border-ink-soft"
                      }`}
                    >
                      <span className="text-xl mb-1">{type.icon}</span>
                      <div>
                        <p className="font-bold text-xs text-ink">{type.label}</p>
                        <p className="text-[10px] text-ink-soft line-clamp-2 mt-0.5">{type.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Taiwo Aloba"
                  className="w-full bg-surface border border-line rounded-bb px-4 py-2 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-surface border border-line rounded-bb px-4 py-2 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+234 800 000 0000"
                    className="w-full bg-surface border border-line rounded-bb px-4 py-2 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Create a secure password"
                    className="w-full bg-surface border border-line rounded-bb pl-4 pr-11 py-2 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft hover:text-ink text-sm font-medium px-1"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <Button type="submit" variant="solid" className="w-full py-3 text-base font-bold">
                  Create Account
                </Button>
                <p className="text-[11px] text-ink-soft text-center mt-2">
                  By clicking Create Account, you agree to our{" "}
                  <Link href="/terms-of-service" className="underline hover:text-ink">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy-policy" className="underline hover:text-ink">
                    Privacy Policy
                  </Link>
                  . A one-time community verification fee applies upon profile setup.
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
