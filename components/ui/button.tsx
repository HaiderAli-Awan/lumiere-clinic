import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-navy text-ivory hover:bg-navy-light shadow-soft hover:shadow-elegant",
        gold: "bg-gold-gradient text-navy-dark hover:brightness-110 shadow-soft hover:shadow-elegant",
        outline:
          "border border-navy/15 bg-transparent text-navy hover:bg-navy hover:text-ivory hover:border-navy",
        "outline-gold":
          "border border-gold/40 bg-transparent text-gold-dark hover:bg-gold hover:text-navy-dark hover:border-gold",
        ghost: "hover:bg-beige hover:text-navy",
        link: "text-navy underline-offset-4 hover:underline",
        secondary: "bg-beige text-navy hover:bg-sand",
        destructive: "bg-red-600 text-ivory hover:bg-red-700",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        xl: "h-16 px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
