"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />

      <main className="grow flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md bg-card border border-line rounded-bb shadow-bb p-8 sm:p-10">
          {/* 1. Heading & Subline per Frozen UX Spec */}
          <div className="text-center mb-8">
            <span className="text-xs font-black uppercase tracking-wider text-accent mb-1 block">
              Account Recovery
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-ink tracking-tight mb-2">
              Forgot Password
            </h1>
            <p className="text-sm text-ink-soft">
              Enter your email address to reset your password
            </p>
          </div>

          {submitted ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-14 h-14 bg-accent-tint text-accent rounded-full flex items-center justify-center text-2xl mx-auto">
                ✓
              </div>
              <h3 className="text-lg font-bold text-ink">Reset Link Sent</h3>
              <p className="text-xs text-ink-soft">
                If an account exists for <strong className="text-ink">{email}</strong>, we have sent instructions to reset your password.
              </p>
              <div className="pt-4">
                <Link href="/auth/login" className="text-sm font-bold text-accent hover:underline">
                  Back to Login
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-surface border border-line rounded-bb px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft focus:outline-accent"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                disabled={isLoading}
                className="w-full py-3 text-base font-bold"
              >
                {isLoading ? "Sending Link..." : "Send Reset Link"}
              </Button>

              <div className="text-center pt-2">
                <Link
                  href="/auth/login"
                  className="text-xs font-bold text-ink-soft hover:text-ink transition-colors"
                >
                  Back to Login
                </Link>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
