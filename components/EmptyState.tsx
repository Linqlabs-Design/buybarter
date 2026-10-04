import Link from "next/link";
import { Button } from "./Button";

export function EmptyState({
  title = "No products found",
  message = "We couldn't find any products in this category. Try exploring other categories or check back later for new items.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="bg-card border border-line rounded-bb p-12 text-center max-w-lg mx-auto my-8 flex flex-col items-center gap-4">
      <div className="w-16 h-16 rounded-full bg-accent-tint text-accent grid place-items-center text-3xl font-bold">
        📦
      </div>
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <p className="text-sm text-ink-soft max-w-sm">{message}</p>
      <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
        <Link href="/explore">
          <Button>Explore All Categories</Button>
        </Link>
      </div>
      <p className="text-xs text-ink-soft mt-2">
        Need help?{" "}
        <Link href="/contact-us" className="text-accent underline font-semibold">
          Contact us
        </Link>
      </p>
    </div>
  );
}
