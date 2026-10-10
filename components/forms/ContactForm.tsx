"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "../Button";
import { Field, inputClass } from "../Field";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

// Frozen fields: Full Name, Email Address, Phone Number, Message, Send Message.
export function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {
      name: v.name.trim() ? undefined : "Enter your full name.",
      email: !v.email ? "Enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) ? undefined : "Enter a valid email address, like name@example.com.",
      message: v.message.trim() ? undefined : "Write your message.",
    };
    setErrors(next);
    if (!next.name && !next.email && !next.message) setDone(true);
  };

  if (done)
    return (
      <div role="status" className="flex flex-col items-center py-10 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-success-tint text-success-ink">
          <Check aria-hidden className="size-7" />
        </span>
        <p className="mt-4 font-display text-2xl font-bold tracking-tight text-ink">Thank you, {v.name.split(" ")[0]}.</p>
        <p className="mt-2 max-w-xs text-ink-soft">This preview does not send messages. Write to support@buybarter.co in the meantime.</p>
      </div>
    );

  const input = (k: "name" | "email", type: string, auto: string) => (
    <input id={`c-${k}`} type={type} autoComplete={auto} value={v[k]} onChange={set(k)}
      aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `c-${k}-err` : undefined} className={inputClass(!!errors[k])} />
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field label="Full Name" id="c-name" error={errors.name}>{input("name", "text", "name")}</Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email Address" id="c-email" error={errors.email}>{input("email", "email", "email")}</Field>
        <Field label="Phone Number" id="c-phone">
          <input id="c-phone" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} className={inputClass(false)} />
        </Field>
      </div>
      <Field label="Message" id="c-message" error={errors.message}>
        <textarea id="c-message" rows={5} value={v.message} onChange={set("message")}
          aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? "c-message-err" : undefined}
          className={`${inputClass(!!errors.message)} py-3`} />
      </Field>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}
