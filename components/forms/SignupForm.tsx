"use client";
import { useState } from "react";
import { Building2, Megaphone, UserRound } from "lucide-react";
import { Button } from "../Button";
import { OrDivider } from "../AuthShell";

// Frozen (frozen-ux-spec.md section 3, Sign up): Create Account, Sign up with Google, "or",
// Select Account Type with Individual, Business, Marketing. The live page asks for nothing else at
// this step, so neither does this one. The next step (details, the one-time access fee) was never
// captured; a choice made here says so instead of inventing it.
const types = [
  { id: "individual", label: "Individual", icon: UserRound },
  { id: "business", label: "Business", icon: Building2 },
  { id: "marketing", label: "Marketing", icon: Megaphone },
] as const;

export function SignupForm() {
  const [type, setType] = useState<string>("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!type) return setError("Choose an account type to continue.");
    setError("");
    setDone(true);
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 data-reveal="lines" className="font-display text-4xl font-bold tracking-[-0.03em] text-ink">
        Create Account
      </h1>
      <Button variant="ghost" size="lg" className="mt-8 w-full" onClick={() => setDone(true)}>
        Sign up with Google
      </Button>
      <OrDivider />
      {done ? (
        <p role="status" className="rounded-bb border border-line bg-surface-tint p-4 text-ink">
          The next step (your details and the one-time access fee) is not part of this preview yet.
        </p>
      ) : (
        <form onSubmit={submit} noValidate>
          <fieldset>
            <legend className="font-display text-xl font-bold tracking-tight text-ink">Select Account Type</legend>
            <div
              role="radiogroup"
              aria-label="Account type"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "type-err" : undefined}
              className="mt-4 grid grid-cols-3 gap-3"
            >
              {types.map(({ id, label, icon: Icon }) => {
                const on = type === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => {
                      setType(id);
                      setError("");
                    }}
                    className={`flex flex-col items-center gap-3 rounded-bb border-2 px-2 py-5 text-sm font-bold transition-colors ${
                      on ? "border-ink bg-ink text-on-dark" : error ? "border-danger-ink text-ink" : "border-line text-ink hover:border-line-strong"
                    }`}
                  >
                    <Icon aria-hidden className="size-7" strokeWidth={1.6} />
                    {label}
                  </button>
                );
              })}
            </div>
            {error && (
              <p id="type-err" role="alert" className="mt-3 text-sm font-bold text-danger-ink">
                {error}
              </p>
            )}
          </fieldset>
          <Button type="submit" size="lg" className="mt-8 w-full">
            Continue
          </Button>
        </form>
      )}
    </div>
  );
}
