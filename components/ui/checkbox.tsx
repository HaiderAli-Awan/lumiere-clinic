import * as React from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    const internalId = React.useId();
    const checkboxId = id ?? internalId;
    return (
      <label
        htmlFor={checkboxId}
        className={cn(
          "flex items-start gap-3 cursor-pointer select-none group",
          className
        )}
      >
        <span className="relative inline-flex h-5 w-5 mt-0.5 shrink-0">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-md border border-navy/25 bg-ivory checked:bg-gold-gradient checked:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 transition-colors"
            {...props}
          />
          <Check
            strokeWidth={3}
            className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 text-navy-dark opacity-0 peer-checked:opacity-100 transition-opacity"
          />
        </span>
        {label && (
          <span className="text-sm text-navy/70 leading-relaxed group-hover:text-navy transition-colors">
            {label}
          </span>
        )}
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";
