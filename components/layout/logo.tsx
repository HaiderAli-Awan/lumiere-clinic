import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "light";
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-baseline gap-1 select-none",
        className
      )}
      aria-label="Lumière Clinic — Home"
    >
      <span
        className={cn(
          "font-display text-2xl md:text-[26px] leading-none tracking-tight transition-colors",
          variant === "light" ? "text-ivory" : "text-navy"
        )}
      >
        Lumière
      </span>
      <span className="h-1.5 w-1.5 rounded-full bg-gold transition-transform group-hover:scale-150" />
    </Link>
  );
}
