import { Badge } from "@/components/ui/badge";
import { BeforeAfterSlider } from "@/components/shared/before-after-slider";
import type { GalleryCase } from "@/lib/data";
import { cn } from "@/lib/utils";

interface GalleryCardProps {
  case_: GalleryCase;
  className?: string;
}

export function GalleryCard({ case_, className }: GalleryCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-3xl border border-navy/5 bg-ivory shadow-soft hover:shadow-elegant transition-shadow",
        className
      )}
    >
      <BeforeAfterSlider
        beforeImage={case_.beforeImage}
        afterImage={case_.afterImage}
        alt={case_.treatment}
        className="aspect-[4/3]"
      />
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-3 mb-2">
          <Badge variant="gold">{case_.treatment}</Badge>
          {case_.treatmentDuration && (
            <span className="text-xs text-navy/55">
              {case_.treatmentDuration}
            </span>
          )}
        </div>
        <p className="font-display text-lg text-navy leading-snug">
          {case_.description}
        </p>
      </div>
    </article>
  );
}
