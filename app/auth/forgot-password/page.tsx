import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ForgotForm } from "@/components/forms/ForgotForm";

export const metadata = { title: "Forgot Password | BuyBarter" };

export default function ForgotPasswordPage() {
  return (
    <>
      <Header />
      <main id="main" className="grid grow place-items-center px-5 py-16 sm:py-24">
        <div className="w-full max-w-md rounded-bb-lg border border-line bg-card p-7 shadow-bb-lg sm:p-10">
          <h1 data-reveal="lines" className="font-display text-4xl font-bold tracking-[-0.03em] text-ink">
            Forgot Password
          </h1>
          <p className="mt-3 text-ink-soft">Enter your email address to reset your password</p>
          <ForgotForm />
          <Link href="/auth/login" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink underline-offset-4 hover:underline">
            <ArrowLeft aria-hidden className="size-4" /> Back to Login
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
