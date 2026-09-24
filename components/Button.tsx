import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "ghost" };

export function Button({ variant = "solid", className = "", ...rest }: Props) {
  const base =
    "rounded-bb px-4 py-2 text-sm font-bold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const look =
    variant === "solid"
      ? "bg-accent text-white"
      : "border border-accent text-accent bg-transparent";
  return <button className={`${base} ${look} ${className}`} {...rest} />;
}
