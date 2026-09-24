"use client";
import { useState } from "react";
import { Button } from "./Button";
import { tradeMode } from "@/lib/config";

// Beyond the Frozen UX Spec, so gated by tradeMode. "visual" is a mock: the
// sheet opens, nothing is sent or stored. "real" is not built yet.
export function TradeButton({ wants }: { wants?: string }) {
  const [open, setOpen] = useState(false);
  if (tradeMode === "off") return null;
  return (
    <>
      <Button variant="ghost" onClick={() => setOpen(true)}>Propose a trade</Button>
      {open && (
        <div role="dialog" aria-label="Propose a trade" className="fixed inset-0 z-10 bg-black/50 grid place-items-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-card rounded-bb p-6 max-w-sm w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold">Propose a trade</h3>
            {wants && <p className="text-sm text-ink-soft">Owner is looking for: {wants}</p>}
            <input className="w-full border border-line rounded-bb px-3 py-2 text-sm" placeholder="What would you offer?" />
            <p className="text-xs text-ink-soft">Mock only, nothing is sent ({tradeMode} mode).</p>
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" onClick={() => setOpen(false)}>Close</Button>
              <Button onClick={() => setOpen(false)}>Send offer</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
