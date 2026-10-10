"use client";
import { useRef, useState } from "react";
import { ArrowLeftRight, Check } from "lucide-react";
import { Button } from "./Button";
import { Sheet } from "./Sheet";
import { Ngn } from "./Ngn";
import { Field, inputClass } from "./Field";
import { tradeMode, type TradeMode } from "@/lib/config";

// Beyond the Frozen UX Spec, so gated by tradeMode (lib/config.ts):
//   off    : nothing renders
//   visual : the "Propose a trade" sheet, nothing is sent or stored (default)
//   real   : offers persist in this browser only, a stand-in until a backend exists
type Offer = { id: string; item: string; cash: number; at: string; status: "Pending" | "Counter-offered" };

export function TradeAction({
  listingId,
  wants,
  sellerName,
  look = "card",
  forcedMode,
}: {
  listingId: string;
  wants?: string;
  sellerName?: string;
  look?: "card" | "detail";
  forcedMode?: TradeMode;
}) {
  const mode = forcedMode ?? tradeMode;
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState("");
  const [cash, setCash] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);
  const btn = useRef<HTMLButtonElement>(null);
  const key = `buybarter_offers_${listingId}`;

  if (mode === "off") return null;

  const openSheet = () => {
    setSent(false);
    setError("");
    if (mode === "real") {
      try {
        setOffers(JSON.parse(localStorage.getItem(key) || "[]"));
      } catch {
        setOffers([]);
      }
    }
    setOpen(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.trim()) {
      setError("Tell the owner what you would like to offer.");
      return;
    }
    setError("");
    if (mode === "real") {
      const next = [
        { id: `o${Date.now()}`, item: item.trim(), cash: Number(cash) || 0, at: new Date().toLocaleString("en-NG"), status: "Pending" as const },
        ...offers,
      ];
      setOffers(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {}
    }
    setItem("");
    setCash("");
    setSent(true);
  };

  return (
    <>
      <Button
        ref={btn}
        variant={look === "detail" ? "dark" : "ghost"}
        size={look === "detail" ? "lg" : "md"}
        onClick={openSheet}
        className={look === "card" ? "w-full" : "w-full sm:w-auto"}
        magnetic={look === "detail"}
      >
        <ArrowLeftRight aria-hidden className="size-4" />
        Propose a trade
      </Button>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        origin={btn}
        title={sent ? "Offer ready" : "Propose a trade"}
        eyebrow={
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
            {mode === "visual" ? "Preview: nothing is sent" : "Saved in this browser only"}
          </span>
        }
      >
        {wants && !sent && (
          <div className="mb-5 rounded-bb border border-line bg-surface-tint p-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">The owner is looking for</p>
            <p className="mt-1 font-bold text-ink">{wants}</p>
          </div>
        )}

        {sent ? (
          <div className="py-4 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-success-tint text-success-ink">
              <Check aria-hidden className="size-7" />
            </span>
            <p className="mx-auto mt-4 max-w-xs text-ink-soft">
              {mode === "visual"
                ? `In the live product this offer would go to ${sellerName ?? "the owner"}. This preview does not send it.`
                : "Your offer is saved in this browser. A real backend would send it to the owner."}
            </p>
            <Button className="mt-6" onClick={() => setOpen(false)}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <Field label="What would you like to offer?" error={error} id={`offer-${listingId}`}>
              <input
                id={`offer-${listingId}`}
                value={item}
                onChange={(e) => setItem(e.target.value)}
                placeholder="e.g. Leather oxford shoes, size 43"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `offer-${listingId}-err` : undefined}
                className={inputClass(!!error)}
              />
            </Field>
            <Field label="Cash top-up (optional)" id={`cash-${listingId}`}>
              <div className="relative">
                <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-[family-name:var(--font-naira)] text-ink-soft">
                  {"\u20A6"}
                </span>
                <input
                  id={`cash-${listingId}`}
                  inputMode="numeric"
                  value={cash}
                  onChange={(e) => setCash(e.target.value.replace(/[^\d]/g, ""))}
                  placeholder="0"
                  className={`${inputClass(false)} pl-12`}
                />
              </div>
            </Field>
            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Send offer</Button>
            </div>
          </form>
        )}

        {mode === "real" && offers.length > 0 && (
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">Your offers ({offers.length})</h3>
            <ul className="mt-3 space-y-2">
              {offers.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 rounded-bb-sm border border-line p-3 text-sm">
                  <span>
                    <b className="text-ink">{o.item}</b>
                    {o.cash > 0 && (
                      <span className="text-ink-soft"> + <Ngn value={o.cash} /></span>
                    )}
                  </span>
                  <span className="rounded-pill bg-surface-tint px-2.5 py-1 text-xs font-bold text-ink">{o.status}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Sheet>
    </>
  );
}
