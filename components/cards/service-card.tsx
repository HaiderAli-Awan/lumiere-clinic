import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Service } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  variant?: "default" | "compact" | "featured";
  className?: string;
}

export function ServiceCard({
  service,
  variant = "default",
  className,
}: ServiceCardProps) {
  const Icon = service.icon;
  const href = `/services/${service.category}#${service.slug}`;

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-navy/5 bg-ivory p-6 md:p-8 shadow-soft transition-all duration-500 hover:shadow-luxe hover:-translate-y-1",
        variant === "featured" && "bg-gradient-to-br from-ivory to-beige/60",
        className
      )}
    >
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/8 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between gap-4 mb-6">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-beige text-gold-dark transition-all duration-300 group-hover:bg-gold-gradient group-hover:text-navy-dark">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/10 text-navy/60 transition-all group-hover:border-gold group-hover:text-gold group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <h3 className="relative font-display text-xl md:text-2xl text-navy leading-tight mb-3 group-hover:text-gold-dark transition-colors">
        {service.title}
      </h3>
      <p className="relative text-sm md:text-base text-navy/65 leading-relaxed flex-1">
        {service.shortDescription}
      </p>

      {variant !== "compact" && service.benefits.length > 0 && (
        <ul className="relative mt-5 space-y-1.5">
          {service.benefits.slice(0, 3).map((b) => (
            <li
              key={b}
              className="flex items-start gap-2 text-xs text-navy/55"
            >
              <span className="mt-1.5 h-1 w-1 rounded-full bg-gold shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
