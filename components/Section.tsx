import type { ReactNode } from "react";

export function Section({ title, children, tone = "plain" }: { title: string; children: ReactNode; tone?: "plain" | "tint" }) {
  return (
    <section className={tone === "tint" ? "bg-accent-tint" : ""}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-black mb-6">{title}</h2>
        {children}
      </div>
    </section>
  );
}
