import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
  align?: "left" | "center";
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  align = "center",
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-beige/50 via-ivory to-ivory" />
      <div className="absolute -top-20 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-gold/8 blur-3xl" />

      <Container size="narrow">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={cn(
              "mb-6 flex flex-wrap items-center gap-1.5 text-xs text-navy/55",
              align === "center" && "justify-center"
            )}
          >
            {breadcrumbs.map((b, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {b.href ? (
                  <Link
                    href={b.href}
                    className="hover:text-navy transition-colors"
                  >
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-navy/80">{b.label}</span>
                )}
                {i < breadcrumbs.length - 1 && (
                  <ChevronRight className="h-3 w-3 text-navy/30" />
                )}
              </span>
            ))}
          </nav>
        )}

        <div className={cn(align === "center" && "text-center")}>
          {eyebrow && (
            <Badge variant="gold" className="mb-5">
              {eyebrow}
            </Badge>
          )}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.05] tracking-tight">
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                "mt-6 text-base md:text-lg text-navy/65 leading-relaxed max-w-2xl",
                align === "center" && "mx-auto"
              )}
            >
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
