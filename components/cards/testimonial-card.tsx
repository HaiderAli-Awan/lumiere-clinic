import { Star, Quote, PlayCircle } from "lucide-react";

import type { Testimonial } from "@/lib/data";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
  variant?: "default" | "compact";
}

export function TestimonialCard({
  testimonial,
  className,
  variant = "default",
}: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-3xl border border-navy/5 bg-ivory p-6 md:p-8 shadow-soft transition-all duration-500 hover:shadow-elegant",
        className
      )}
    >
      <Quote
        className="absolute top-6 right-6 h-10 w-10 text-gold/15"
        aria-hidden
      />

      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-gold text-gold"
            aria-hidden
          />
        ))}
        <span className="sr-only">{testimonial.rating} out of 5 stars</span>
      </div>

      <blockquote className={cn(
        "font-display text-navy leading-snug flex-1",
        variant === "compact" ? "text-base md:text-lg" : "text-lg md:text-xl"
      )}>
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <footer className="mt-6 flex items-center justify-between gap-3 pt-5 border-t border-navy/5">
        <div>
          <p className="font-medium text-navy text-sm">{testimonial.name}</p>
          <p className="text-xs text-navy/55 mt-0.5">
            {testimonial.service} · {testimonial.location}
          </p>
        </div>
        {testimonial.hasVideo && (
          <button
            className="flex items-center gap-1.5 text-xs font-medium text-gold-dark hover:text-gold transition-colors"
            aria-label={`Watch video testimonial from ${testimonial.name}`}
          >
            <PlayCircle className="h-4 w-4" />
            Watch
          </button>
        )}
      </footer>
    </article>
  );
}
