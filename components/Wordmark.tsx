// Text wordmark: the real logo file was never supplied, so the mark is set in type, never drawn.
// Logotypes are exempt from text-contrast minimums.
export function Wordmark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span
      className={`font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.04em] ${
        tone === "dark" ? "text-ink" : "text-on-dark"
      } ${className}`}
    >
      buy<span className="text-accent">barter</span>
    </span>
  );
}
