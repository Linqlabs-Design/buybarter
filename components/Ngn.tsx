// Naira amounts. Lato has no Naira glyph, so the sign is set in Noto Sans.
export function Ngn({ value }: { value: number }) {
  return (
    <span className="tabular-nums whitespace-nowrap">
      <span className="font-[family-name:var(--font-naira)] font-normal">{"₦"}</span>
      {value.toLocaleString("en-NG")}
    </span>
  );
}
