import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors tracking-wide",
  {
    variants: {
      variant: {
        default: "border-navy/15 bg-beige text-navy",
        gold: "border-gold/30 bg-gold/10 text-gold-dark",
        outline: "border-navy/20 bg-transparent text-navy",
        dark: "border-transparent bg-navy text-ivory",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
