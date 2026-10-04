"use client";
import { useState, useEffect } from "react";
import { Button } from "./Button";
import { tradeMode, type TradeMode, formatNgn } from "@/lib/config";

type Offer = {
  id: string;
  listingId: string;
  itemOffered: string;
  cashDifferenceNgn: number;
  timestamp: string;
  status: "Pending" | "Counter-offered" | "Accepted";
  counterOfferText?: string;
};

export function ListingTradeAction({
  listingId,
  wants,
  forcedMode,
}: {
  listingId: string;
  wants?: string;
  forcedMode?: TradeMode;
}) {
  const activeMode = forcedMode || tradeMode;
  const [open, setOpen] = useState(false);
  const [itemOffered, setItemOffered] = useState("");
  const [cashDiff, setCashDiff] = useState("");
  const [submittedVisual, setSubmittedVisual] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);

  // Load persisted offers for "real" mode
  useEffect(() => {
    if (activeMode === "real" && typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(`buybarter_offers_${listingId}`);
        if (stored) {
          setOffers(JSON.parse(stored));
        } else {
          // Pre-populate with one realistic seed offer so "real" mode shows negotiation state
          const initial: Offer[] = [
            {
              id: "off-1",
              listingId,
              itemOffered: "MacBook Air 2020 (8GB/256GB)",
              cashDifferenceNgn: 30000,
              timestamp: "Yesterday, 4:15 PM",
              status: "Counter-offered",
              counterOfferText: "Would you consider adding ₦50,000 cash difference instead?",
            },
          ];
          setOffers(initial);
          localStorage.setItem(`buybarter_offers_${listingId}`, JSON.stringify(initial));
        }
      } catch {
        // Fallback gracefully
      }
    }
  }, [listingId, activeMode]);

  if (activeMode === "off") {
    return null;
  }

  const handleRealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemOffered.trim()) return;

    const newOffer: Offer = {
      id: `off-${Date.now()}`,
      listingId,
      itemOffered: itemOffered.trim(),
      cashDifferenceNgn: Number(cashDiff) || 0,
      timestamp: "Just now",
      status: "Pending",
    };

    const updated = [newOffer, ...offers];
    setOffers(updated);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(`buybarter_offers_${listingId}`, JSON.stringify(updated));
      } catch {}
    }
    setItemOffered("");
    setCashDiff("");
    setSubmittedVisual(true);
  };

  return (
    <div className="pt-2">
      <div className="flex items-center gap-3">
        <Button
          onClick={() => {
            setSubmittedVisual(false);
            setOpen(true);
          }}
          className="w-full sm:w-auto px-6 py-3 text-base flex items-center justify-center gap-2 cursor-pointer shadow-md"
        >
          <span>🤝 Propose a Trade</span>
          <span className="text-xs bg-black/20 px-2 py-0.5 rounded font-normal uppercase tracking-wide">
            {activeMode} mode
          </span>
        </Button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Propose a trade dialog"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs grid place-items-center p-4 overflow-y-auto"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-card border border-line rounded-bb p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <div>
                <h3 className="text-xl font-black text-ink">Propose a Trade</h3>
                <p className="text-xs text-ink-soft mt-0.5">
                  Mode: <strong className="uppercase text-accent">{activeMode}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-ink-soft hover:text-ink text-2xl font-bold cursor-pointer p-1"
                aria-label="Close dialog"
              >
                &times;
              </button>
            </div>

            {wants && (
              <div className="bg-accent-tint border border-accent/20 rounded-bb p-4 text-sm">
                <span className="font-bold text-accent block mb-1">
                  Owner is looking for:
                </span>
                <p className="text-ink">{wants}</p>
              </div>
            )}

            {/* VISUAL MODE FLOW */}
            {activeMode === "visual" && (
              <>
                {!submittedVisual ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmittedVisual(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-bold uppercase text-ink-soft mb-1.5">
                        What item would you like to offer?
                      </label>
                      <input
                        required
                        value={itemOffered}
                        onChange={(e) => setItemOffered(e.target.value)}
                        placeholder="e.g. Leather Oxford Shoes, Size 43"
                        className="w-full bg-surface-tint border border-line rounded-bb px-3.5 py-2.5 text-sm text-ink focus:outline-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-ink-soft mb-1.5">
                        Optional cash top-up (₦)
                      </label>
                      <input
                        type="number"
                        value={cashDiff}
                        onChange={(e) => setCashDiff(e.target.value)}
                        placeholder="0"
                        className="w-full bg-surface-tint border border-line rounded-bb px-3.5 py-2.5 text-sm text-ink focus:outline-accent"
                      />
                    </div>
                    <p className="text-xs text-ink-soft italic">
                      Visual prototype only: clicking send simulates the offer review without writing to a backend.
                    </p>
                    <div className="flex gap-3 justify-end pt-2">
                      <Button variant="ghost" type="button" onClick={() => setOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Submit Mock Offer</Button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full grid place-items-center text-2xl mx-auto">
                      ✓
                    </div>
                    <h4 className="text-lg font-bold text-ink">Trade Proposal Sent!</h4>
                    <p className="text-sm text-ink-soft max-w-sm mx-auto">
                      In visual mode, this sheet verifies the layout and user affordance without requiring backend auth or state.
                    </p>
                    <Button onClick={() => setOpen(false)}>Done</Button>
                  </div>
                )}
              </>
            )}

            {/* REAL MODE FLOW */}
            {activeMode === "real" && (
              <div className="space-y-5">
                <form onSubmit={handleRealSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-ink-soft mb-1">
                      Offer an item in exchange
                    </label>
                    <input
                      required
                      value={itemOffered}
                      onChange={(e) => setItemOffered(e.target.value)}
                      placeholder="Describe the item you are trading"
                      className="w-full bg-surface-tint border border-line rounded-bb px-3 py-2 text-sm text-ink focus:outline-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-ink-soft mb-1">
                      Cash difference (+ or - ₦)
                    </label>
                    <input
                      type="number"
                      value={cashDiff}
                      onChange={(e) => setCashDiff(e.target.value)}
                      placeholder="0"
                      className="w-full bg-surface-tint border border-line rounded-bb px-3 py-2 text-sm text-ink focus:outline-accent"
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Record New Trade Offer
                  </Button>
                </form>

                {/* Persisted negotiation thread */}
                <div className="pt-3 border-t border-line space-y-3 max-h-60 overflow-y-auto">
                  <h4 className="text-xs font-black uppercase text-ink-soft tracking-wider">
                    Negotiation History ({offers.length})
                  </h4>
                  {offers.map((o) => (
                    <div key={o.id} className="bg-surface-tint border border-line rounded-bb p-3 text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-bold">
                        <span>{o.itemOffered}</span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                            o.status === "Counter-offered"
                              ? "bg-amber-100 text-amber-800"
                              : o.status === "Accepted"
                              ? "bg-green-100 text-green-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {o.status}
                        </span>
                      </div>
                      {o.cashDifferenceNgn > 0 && (
                        <p className="text-ink-soft">
                          Cash addition: <strong>{formatNgn(o.cashDifferenceNgn)}</strong>
                        </p>
                      )}
                      {o.counterOfferText && (
                        <p className="text-amber-900 bg-amber-50 p-2 rounded border border-amber-200 mt-1">
                          <strong>Owner Counter-Offer:</strong> {o.counterOfferText}
                        </p>
                      )}
                      <p className="text-[10px] text-ink-soft text-right">{o.timestamp}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
