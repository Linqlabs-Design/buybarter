"use client";
import { useEffect, useState } from "react";

// Reads the live token values from :root, so this table can never drift from globals.css.
const pairs: [string, string, string][] = [
  ["--bb-ink", "--bb-surface", "Body and headings on the page"],
  ["--bb-ink", "--bb-card", "Text on cards"],
  ["--bb-ink-soft", "--bb-surface", "Secondary text on the page"],
  ["--bb-ink-soft", "--bb-card", "Secondary text on cards"],
  ["--bb-ink-soft", "--bb-surface-tint", "Secondary text on tinted sections"],
  ["--bb-on-accent", "--bb-accent", "Label on an orange button or tag"],
  ["--bb-accent-ink", "--bb-card", "Orange text and links on cards"],
  ["--bb-accent-ink", "--bb-surface", "Orange text and links on the page"],
  ["--bb-on-dark", "--bb-ink", "Text on navy panels"],
  ["--bb-on-dark-soft", "--bb-ink", "Secondary text on navy panels"],
  ["--bb-on-dark", "--bb-marquee", "Marquee text"],
  ["--bb-accent-on-dark", "--bb-marquee", "Marquee highlight"],
  ["--bb-danger-ink", "--bb-card", "Error messages"],
  ["--bb-success-ink", "--bb-success-tint", "Success icon"],
];

const lum = (hex: string) => {
  let h = hex.replace("#", "");
  // The CSS minifier shortens #ffffff to #fff: expand before reading channels.
  if (h.length === 3) h = h.replace(/./g, (x) => x + x);
  const c = h
    .match(/../g)!
    .map((h) => parseInt(h, 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

type Row = { fg: string; bg: string; use: string; r: number };

export function ContrastTable() {
  const [rows, setRows] = useState<Row[]>([]);
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    const v = (name: string) => cs.getPropertyValue(name).trim();
    // Measuring what the browser applied is the point of this table, so it reads the DOM after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRows(pairs.map(([fg, bg, use]) => ({ fg, bg, use, r: ratio(v(fg), v(bg)) })));
  }, []);
  return (
    <div className="overflow-x-auto rounded-bb border border-line bg-card">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-[0.1em] text-ink-soft">
          <tr>
            <th className="p-3">Sample</th>
            <th className="p-3">Pair</th>
            <th className="p-3">Use</th>
            <th className="p-3 text-right">Ratio</th>
            <th className="p-3">AA</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.fg + r.bg} className="border-b border-line last:border-0">
              <td className="p-3">
                <span className="inline-block rounded-bb-sm px-3 py-1.5 font-bold" style={{ color: `var(${r.fg})`, background: `var(${r.bg})` }}>
                  Aa 123
                </span>
              </td>
              <td className="p-3 font-mono text-xs text-ink-soft">
                {r.fg} on {r.bg}
              </td>
              <td className="p-3 text-ink">{r.use}</td>
              <td className="p-3 text-right font-bold tabular-nums text-ink">{r.r.toFixed(2)}:1</td>
              <td className="p-3 font-bold text-ink">{r.r >= 4.5 ? "Pass" : r.r >= 3 ? "Large text only" : "Fail"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
