// One form-field language: label above, 48 px control, error as a role="alert" line under it.
export const inputClass = (invalid: boolean) =>
  `w-full min-h-12 rounded-bb-sm border bg-card px-4 text-base text-ink placeholder:text-ink-soft transition-colors focus:outline-none focus:ring-2 focus:ring-accent-ink/30 ${
    invalid ? "border-danger-ink" : "border-line-strong focus:border-ink"
  }`;

export function Field({
  label,
  id,
  error,
  hint,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} role="alert" className="mt-2 text-sm font-bold text-danger-ink">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-2 text-sm text-ink-soft">{hint}</p>
      ) : null}
    </div>
  );
}
