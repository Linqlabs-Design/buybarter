"use client";
import { useState } from "react";
import { Button } from "../Button";
import { Field, inputClass } from "../Field";

export function ForgotForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError(email ? "Enter a valid email address, like name@example.com." : "Enter your email address.");
    setError("");
    setDone(true);
  };
  return done ? (
    <p role="status" className="mt-8 rounded-bb border border-line bg-surface-tint p-4 text-ink">
      This preview does not send email. On the live site, a reset link goes to {email}.
    </p>
  ) : (
    <form onSubmit={submit} noValidate className="mt-8 space-y-5">
      <Field label="Email Address" id="forgot-email" error={error}>
        <input id="forgot-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined} aria-describedby={error ? "forgot-email-err" : undefined} className={inputClass(!!error)} />
      </Field>
      <Button type="submit" size="lg" className="w-full">
        Send Reset Link
      </Button>
    </form>
  );
}
