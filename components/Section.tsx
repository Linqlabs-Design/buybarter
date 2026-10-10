import type { ReactNode } from "react";

// One section rhythm for every page: the same vertical space, container, eyebrow and title scale.
export function Section({
  id,
  eyebrow,
  title,
  lede,
  action,
  children,
  className = "",
  tone = "plain",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lede?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "plain" | "tint" | "card";
}) {
  const bg = { plain: "", tint: "bg-surface-tint", card: "bg-card" }[tone];
  return (
    <section id={id} className={`${bg} ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-(--bb-section-y) sm:px-6">
        <SectionHead eyebrow={eyebrow} title={title} lede={lede} action={action} />
        {children}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  action,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  lede?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className={`mb-3 text-xs font-bold uppercase tracking-[0.16em] ${dark ? "text-on-dark-soft" : "text-ink-soft"}`}>
            {eyebrow}
          </p>
        )}
        <h2
          data-reveal="lines"
          className={`font-display text-(length:--bb-text-2xl) font-bold leading-[1.05] tracking-[-0.03em] ${dark ? "text-on-dark" : "text-ink"}`}
        >
          {title}
        </h2>
        {lede && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-on-dark-soft" : "text-ink-soft"}`}>{lede}</p>}
      </div>
      {action}
    </div>
  );
}
