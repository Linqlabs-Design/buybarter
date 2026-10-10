import { AuthShell } from "@/components/AuthShell";
import { ButtonLink } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata = { title: "Log In | BuyBarter" };

export default function LoginPage() {
  return (
    <>
      <Header />
      <AuthShell
        panelSide="right"
        panel={
          <>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Hello, Welcome.</h2>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-on-dark-soft">
              Enter your information to get started now and start swapping amazing products.
            </p>
            <ButtonLink href="/auth/signup" variant="ghost-light" size="lg" className="mt-8 self-start">
              Sign Up
            </ButtonLink>
          </>
        }
      >
        <LoginForm />
      </AuthShell>
      <Footer />
    </>
  );
}
