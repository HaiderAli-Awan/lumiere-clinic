import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleClassName,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-gold-dark">
          <span className="h-px w-8 bg-gold" />
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          "font-display text-3xl md:text-4xl lg:text-5xl text-navy leading-[1.1] tracking-tight",
          titleClassName
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className="mt-5 text-base md:text-lg text-navy/65 leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
