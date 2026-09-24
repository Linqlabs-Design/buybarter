export function Ngn({ value }: { value: number }) {
  return (
    <>
      <span style={{ fontFamily: "var(--font-naira), sans-serif" }}>{"\u20A6"}</span>
      {value.toLocaleString("en-NG")}
    </>
  );
}
