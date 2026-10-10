import { AuthShell } from "@/components/AuthShell";
import { ButtonLink } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SignupForm } from "@/components/forms/SignupForm";

export const metadata = { title: "Sign Up | BuyBarter" };

export default function SignupPage() {
  return (
    <>
      <Header />
      <AuthShell
        panelSide="left"
        panel={
          <>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Unlock Your Exclusive Bartering Community
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-on-dark-soft">
              Join a secure, verified marketplace where buyers and sellers connect to barter goods and services with
              confidence. A one-time access fee helps us keep the platform trusted and high-quality for everyone.
            </p>
            <p className="mt-10 text-sm font-bold text-on-dark-soft">Already have an account?</p>
            <ButtonLink href="/auth/login" variant="ghost-light" size="lg" className="mt-3 self-start">
              Log In
            </ButtonLink>
          </>
        }
      >
        <SignupForm />
      </AuthShell>
      <Footer />
    </>
  );
}
