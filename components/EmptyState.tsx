import Link from "next/link";
import { PackageOpen } from "lucide-react";
import { ButtonLink } from "./Button";

// Frozen copy and actions (frozen-ux-spec.md section 5): the empty "For Barter" view.
export function EmptyState({
  title = "No products found",
  message = "We couldn't find any products in this category. Try exploring other categories or check back later for new items.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-bb-lg border border-dashed border-line-strong bg-card px-6 py-14 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-surface-tint text-ink">
        <PackageOpen aria-hidden className="size-7" strokeWidth={1.6} />
      </span>
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{title}</h2>
      <p className="max-w-sm text-ink-soft">{message}</p>
      <ButtonLink href="/explore" className="mt-2">
        Explore All Categories
      </ButtonLink>
      <p className="text-sm text-ink-soft">
        Need help?{" "}
        <Link href="/contact-us" className="font-bold text-accent-ink underline underline-offset-4">
          Contact us
        </Link>
      </p>
    </div>
  );
}
