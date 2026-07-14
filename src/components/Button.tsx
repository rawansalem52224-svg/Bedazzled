import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-berry-600 text-ivory shadow-[3px_3px_0_0_rgba(58,43,61,0.15)] hover:bg-berry-500 hover:-translate-y-0.5 focus-visible:outline-gold-500",
  secondary:
    "bg-transparent text-plum-900 border-2 border-berry-600 hover:bg-peach/50 focus-visible:outline-gold-700",
  ghost:
    "bg-transparent text-plum-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-berry-600 focus-visible:outline-gold-700",
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        variants[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}
