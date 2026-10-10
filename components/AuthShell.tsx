import type { ReactNode } from "react";

// The two-column auth card (frozen sides: login has the form left and the dark panel right; sign up
// mirrors it). On phones the form comes first and the panel follows.
export function AuthShell({ panel, children, panelSide }: { panel: ReactNode; children: ReactNode; panelSide: "left" | "right" }) {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-3 py-6 sm:px-6 sm:py-12">
      <div className="grid overflow-clip rounded-bb-lg border border-line bg-card shadow-bb-lg lg:grid-cols-2">
        <div className={`px-5 py-10 sm:px-12 sm:py-14 ${panelSide === "left" ? "lg:order-2" : ""}`}>{children}</div>
        <div
          className={`relative isolate flex flex-col justify-end overflow-clip bg-ink px-6 py-12 text-on-dark sm:px-12 lg:min-h-[640px] ${
            panelSide === "left" ? "lg:order-1" : ""
          }`}
        >
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--bb-on-dark)_12%,transparent),transparent)]" />
          <div aria-hidden className="absolute -bottom-32 -left-20 -z-10 size-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--bb-on-dark)_8%,transparent),transparent)]" />
          {panel}
        </div>
      </div>
    </main>
  );
}

export function OrDivider() {
  return (
    <div className="my-6 flex items-center gap-4 text-sm text-ink-soft">
      <span className="h-px grow bg-line" />
      or
      <span className="h-px grow bg-line" />
    </div>
  );
}
