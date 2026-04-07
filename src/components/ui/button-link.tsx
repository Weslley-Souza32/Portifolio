import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: "primary" | "secondary";
};

export function ButtonLink({
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ease-out active:scale-[0.99]",
        variant === "primary" &&
          "bg-emerald-300 text-emerald-950 shadow-glow hover:-translate-y-0.5 hover:bg-emerald-200 hover:shadow-[0_18px_50px_rgba(16,185,129,0.22)]",
        variant === "secondary" &&
          "border border-white/12 bg-white/5 text-white hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/10",
        className,
      )}
      {...props}
    />
  );
}
