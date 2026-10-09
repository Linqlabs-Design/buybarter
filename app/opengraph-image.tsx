import { ImageResponse } from "next/og";

export const alt = "BuyBarter: trade your goods without the need for cash";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Text wordmark only (the real logo file was never supplied; never redraw a company's mark).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#faf8f5",
          color: "#0b1c35",
        }}
      >
        <div style={{ display: "flex", fontSize: 64, fontWeight: 900, letterSpacing: -2 }}>
          buy<span style={{ color: "#ff5722" }}>barter</span>
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3, maxWidth: 940 }}>
          Trade your goods without the need for cash.
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 30, color: "#5c6370" }}>
          <span style={{ display: "flex", background: "#ff5722", color: "#0b1c35", borderRadius: 999, padding: "10px 26px", fontWeight: 700 }}>
            Buy
          </span>
          <span style={{ display: "flex", background: "#0b1c35", color: "#ffffff", borderRadius: 999, padding: "10px 26px", fontWeight: 700 }}>
            Sell
          </span>
          <span style={{ display: "flex", border: "2px solid #0b1c35", borderRadius: 999, padding: "8px 26px", fontWeight: 700, color: "#0b1c35" }}>
            Barter
          </span>
        </div>
      </div>
    ),
    size,
  );
}
