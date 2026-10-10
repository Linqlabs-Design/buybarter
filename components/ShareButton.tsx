"use client";
import { useState } from "react";
import { Check, Share2 } from "lucide-react";

// Native share sheet where the device has one, otherwise copy the link and say so.
export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        const url = window.location.href;
        try {
          if (navigator.share) await navigator.share({ title, url });
          else {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }
        } catch {}
      }}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill border border-line-strong bg-card px-4 text-sm font-bold text-ink transition-colors hover:border-ink"
    >
      {copied ? <Check aria-hidden className="size-4" /> : <Share2 aria-hidden className="size-4" />}
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}
