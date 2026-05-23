import Link from "next/link";
import { Calendar, Languages } from "lucide-react";

import type { Doctor } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SmartImage } from "@/components/shared/smart-image";
import { cn } from "@/lib/utils";

interface DoctorCardProps {
  doctor: Doctor;
  className?: string;
  compact?: boolean;
}

export function DoctorCard({ doctor, className, compact }: DoctorCardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-3xl border border-navy/5 bg-ivory shadow-soft transition-all duration-500 hover:shadow-luxe",
        className
      )}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige">
        <SmartImage
          src={doctor.image}
          alt={doctor.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          fallbackLabel={doctor.name.split(" ").pop()}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/65 via-navy/15 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <Badge variant="dark" className="bg-ivory/95 text-navy border-transparent">
            {doctor.experience}+ years experience
          </Badge>
        </div>
      </div>
      <div className={cn("p-6", compact ? "pb-4" : "md:p-7")}>
        <h3 className="font-display text-xl md:text-2xl text-navy leading-tight">
          {doctor.name}
        </h3>
        <p className="mt-1 text-sm text-gold-dark font-medium">{doctor.title}</p>

        {!compact && (
          <>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {doctor.specialties.slice(0, 3).map((s) => (
                <Badge key={s} variant="outline" className="text-xs">
                  {s}
                </Badge>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-navy/55">
              <Languages className="h-3.5 w-3.5" />
              {doctor.languages.join(" · ")}
            </div>

            <Button
              asChild
              variant="outline-gold"
              size="sm"
              className="mt-5 w-full"
            >
              <Link href={`/book?doctor=${doctor.slug}`}>
                <Calendar className="h-3.5 w-3.5" />
                Book with {doctor.name.split(" ").slice(-1)[0]}
              </Link>
            </Button>
          </>
        )}
      </div>
    </article>
  );
}
