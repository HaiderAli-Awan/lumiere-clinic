import Link from "next/link";
import { ArrowRight, Award, GraduationCap, Globe2 } from "lucide-react";

import { doctors } from "@/lib/data";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SmartImage } from "@/components/shared/smart-image";
import { AnimatedSection } from "@/components/shared/animated-section";

export function DoctorIntro() {
  const lead = doctors[0];

  return (
    <section className="py-20 md:py-28 bg-ivory overflow-hidden">
      <Container>
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-12 items-center">
          <AnimatedSection direction="left" className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-beige shadow-luxe">
                <SmartImage
                  src={lead.image}
                  alt={lead.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  fallbackLabel={lead.name.split(" ").pop()}
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl border border-navy/5 bg-ivory p-5 shadow-elegant max-w-[200px]">
                <p className="text-xs uppercase tracking-[0.2em] text-gold-dark mb-1">
                  Lead Clinician
                </p>
                <p className="font-display text-lg text-navy leading-snug">
                  {lead.experience}+ years of artistry
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" className="lg:col-span-7">
            <Badge variant="gold" className="mb-5">
              Meet Your Clinician
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-navy leading-[1.1] tracking-tight">
              {lead.name}
            </h2>
            <p className="mt-2 text-base md:text-lg text-gold-dark font-medium">
              {lead.title}
            </p>
            <p className="mt-6 text-base md:text-lg text-navy/70 leading-relaxed">
              {lead.bio}
            </p>

            <ul className="mt-8 space-y-3">
              {lead.credentials.slice(0, 3).map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 text-sm md:text-base text-navy/75"
                >
                  <GraduationCap className="h-4 w-4 mt-1 text-gold shrink-0" />
                  {c}
                </li>
              ))}
              <li className="flex items-start gap-3 text-sm md:text-base text-navy/75">
                <Globe2 className="h-4 w-4 mt-1 text-gold shrink-0" />
                Speaks {lead.languages.join(", ")}
              </li>
              <li className="flex items-start gap-3 text-sm md:text-base text-navy/75">
                <Award className="h-4 w-4 mt-1 text-gold shrink-0" />
                Specializes in {lead.specialties.join(", ")}
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg">
                <Link href={`/book?doctor=${lead.slug}`}>
                  Book with {lead.name.split(" ").pop()}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/doctors">Meet the team</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
