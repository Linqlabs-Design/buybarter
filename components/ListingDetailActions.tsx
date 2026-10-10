"use client";
import { useRef, useState } from "react";
import { Check, LockKeyhole, MapPin, Star } from "lucide-react";
import { Button, ButtonLink } from "./Button";
import { Field, inputClass } from "./Field";
import { Sheet } from "./Sheet";

// Frozen (frozen-ux-spec.md section 3, Item detail item 8): Show Account (greyed on the listing the
// spec checked), Rate & Review, Show Contact Info. What the last two open was never captured
// logged-out, so contact details sit behind log in and nothing invents a seller's phone or email.
export function ListingDetailActions({ sellerName, city }: { sellerName: string; city?: string }) {
  const [contact, setContact] = useState(false);
  const [review, setReview] = useState(false);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const contactBtn = useRef<HTMLButtonElement>(null);
  const reviewBtn = useRef<HTMLButtonElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return setError("Choose a rating from 1 to 5 stars.");
    setError("");
    setDone(true);
  };

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Button variant="ghost" disabled title="Not available for this seller">
        Show Account
      </Button>
      <Button
        ref={reviewBtn}
        variant="ghost"
        onClick={() => {
          setDone(false);
          setReview(true);
        }}
      >
        Rate &amp; Review
      </Button>
      <Button ref={contactBtn} onClick={() => setContact(true)}>
        Show Contact Info
      </Button>

      <Sheet open={contact} onClose={() => setContact(false)} origin={contactBtn} title="Seller contact">
        <div className="flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-ink font-display text-lg font-bold text-on-dark">
            {sellerName.split(" ").map((w) => w[0]).join("").slice(0, 2)}
          </span>
          <div>
            <p className="font-bold text-ink">{sellerName}</p>
            {city && (
              <p className="flex items-center gap-1.5 text-sm text-ink-soft">
                <MapPin aria-hidden className="size-4" /> {city}
              </p>
            )}
          </div>
        </div>
        <div className="mt-5 flex gap-3 rounded-bb border border-line bg-surface-tint p-4 text-sm text-ink">
          <LockKeyhole aria-hidden className="mt-0.5 size-4 shrink-0" />
          <p>Log in to see {sellerName}&apos;s phone number and email address.</p>
        </div>
        <ButtonLink href="/auth/login" className="mt-5 w-full">
          Log In
        </ButtonLink>
      </Sheet>

      <Sheet open={review} onClose={() => setReview(false)} origin={reviewBtn} title={done ? "Thank you" : "Rate & Review"}>
        {done ? (
          <div className="py-2 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-success-tint text-success-ink">
              <Check aria-hidden className="size-7" />
            </span>
            <p className="mx-auto mt-4 max-w-xs text-ink-soft">
              Your {rating}-star review of {sellerName} is ready. This preview does not post it.
            </p>
            <Button className="mt-6" onClick={() => setReview(false)}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-5">
            <fieldset>
              <legend className="mb-2 text-sm font-bold text-ink">Your rating</legend>
              <div
                role="radiogroup"
                aria-label="Rating"
                aria-invalid={error ? true : undefined}
                className="flex gap-1"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    onClick={() => setRating(n)}
                    className="grid size-11 place-items-center rounded-full transition-colors hover:bg-surface-tint"
                  >
                    <Star aria-hidden className={`size-7 ${n <= rating ? "fill-ink text-ink" : "text-line-strong"}`} />
                  </button>
                ))}
              </div>
              {error && (
                <p role="alert" className="mt-2 text-sm font-bold text-danger-ink">
                  {error}
                </p>
              )}
            </fieldset>
            <Field label="Review (optional)" id="review-text">
              <textarea
                id="review-text"
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={`How was trading with ${sellerName}?`}
                className={`${inputClass(false)} py-3`}
              />
            </Field>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="ghost" onClick={() => setReview(false)}>
                Cancel
              </Button>
              <Button type="submit">Submit Review</Button>
            </div>
          </form>
        )}
      </Sheet>
    </div>
  );
}
