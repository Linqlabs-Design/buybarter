// The trade mechanic is beyond the Frozen UX Spec (a new action on cards and
// detail), so it sits behind one switch. His call 2026-09-24: build both and
// review later. Default is "visual". Set NEXT_PUBLIC_TRADE_MODE to override.
//   off    : no trade action at all (strictly frozen UX)
//   visual : "Propose a trade" opens a mocked offer sheet, nothing persists
//   real   : persisted offer and counter-offer flow (not built yet)
export type TradeMode = "off" | "visual" | "real";

const raw = process.env.NEXT_PUBLIC_TRADE_MODE;
export const tradeMode: TradeMode =
  raw === "off" || raw === "real" ? raw : "visual";

export const formatNgn = (n: number) => `₦${n.toLocaleString("en-NG")}`;
