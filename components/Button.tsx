import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "dark" | "ghost" | "ghost-light";
export type ButtonSize = "md" | "lg";

// One button language: pill, bold, a 44 px minimum target. Orange is reserved for the primary
// action; its label is navy because white on #ff5722 is 3.2:1 and fails AA at this size.
export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-pill font-bold whitespace-nowrap select-none " +
    "transition-[background-color,border-color,color,box-shadow] duration-200 ease-bb " +
    "disabled:cursor-not-allowed disabled:opacity-50";
  const sizes = { md: "min-h-11 px-5 text-sm", lg: "min-h-13 px-7 text-base" };
  const looks = {
    primary: "bg-accent text-on-accent shadow-bb hover:shadow-bb-lg hover:bg-[color-mix(in_srgb,var(--bb-accent)_88%,white)]",
    dark: "bg-ink text-on-dark hover:bg-[color-mix(in_srgb,var(--bb-ink)_86%,white)]",
    ghost: "border border-line-strong bg-card/60 text-ink hover:border-ink",
    "ghost-light": "border border-white/40 text-on-dark hover:border-white hover:bg-white/10",
  };
  return `${base} ${sizes[size]} ${looks[variant]} ${extra}`;
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; magnetic?: boolean; children: ReactNode };

export function Button({
  variant,
  size,
  magnetic,
  className = "",
  type = "button",
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} data-magnetic={magnetic || undefined} className={buttonClass(variant, size, className)} {...rest} />
  );
}

export function ButtonLink({
  variant,
  size,
  magnetic,
  className = "",
  href,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <Link href={href} data-magnetic={magnetic || undefined} className={buttonClass(variant, size, className)} {...rest} />
  );
}
