"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "../Button";
import { Field, inputClass } from "../Field";
import { OrDivider } from "../AuthShell";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Frozen fields (frozen-ux-spec.md section 3, Login). There is no backend: a valid submit says so.
export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      email: !email ? "Enter your email address." : !emailOk(email) ? "Enter a valid email address, like name@example.com." : undefined,
      password: !password ? "Enter your password." : undefined,
    };
    setErrors(next);
    if (!next.email && !next.password) setDone(true);
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 data-reveal="lines" className="font-display text-4xl font-bold tracking-[-0.03em] text-ink">
        Log into your account
      </h1>
      <Button variant="ghost" size="lg" className="mt-8 w-full" onClick={() => setDone(true)}>
        Log in with Google
      </Button>
      <OrDivider />
      {done ? (
        <p role="status" className="rounded-bb border border-line bg-surface-tint p-4 text-ink">
          This preview has no accounts yet, so it does not log you in.
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5">
          <Field label="Email Address" id="login-email" error={errors.email}>
            <input id="login-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
              aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "login-email-err" : undefined} className={inputClass(!!errors.email)} />
          </Field>
          <Field label="Password" id="login-password" error={errors.password}>
            <div className="relative">
              <input id="login-password" type={show ? "text" : "password"} autoComplete="current-password" value={password}
                onChange={(e) => setPassword(e.target.value)} aria-invalid={errors.password ? true : undefined}
                aria-describedby={errors.password ? "login-password-err" : undefined} className={`${inputClass(!!errors.password)} pr-14`} />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:text-ink">
                {show ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
              </button>
            </div>
          </Field>
          <div className="flex items-center justify-between gap-4">
            <label className="flex items-center gap-2.5 text-sm font-bold text-ink">
              <input type="checkbox" className="size-5 rounded accent-[var(--bb-ink)]" /> Remember Me
            </label>
            <Link href="/auth/forgot-password" className="text-sm font-bold text-accent-ink underline underline-offset-4">
              Forgot Password?
            </Link>
          </div>
          <Button type="submit" size="lg" className="w-full">
            Log In
          </Button>
        </form>
      )}
    </div>
  );
}
