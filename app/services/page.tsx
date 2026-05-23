import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Smile, Sparkles } from "lucide-react";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/shared/animated-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Lumière Clinic's full service offering across advanced dentistry and aesthetic medicine.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Two disciplines, one philosophy."
        description="Choose your path — both pillars share the same artistry, the same care, and the same commitment to lasting results."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <AnimatedSection direction="left">
              <Link
                href="/services/dentistry"
                className="group block rounded-[2rem] overflow-hidden border border-navy/5 bg-ivory shadow-soft hover:shadow-luxe transition-all duration-500"
              >
                <div className="p-10 md:p-14">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-navy-dark">
                    <Smile className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <h2 className="mt-8 font-display text-3xl md:text-4xl text-navy leading-tight group-hover:text-gold-dark transition-colors">
                    Advanced Dentistry
                  </h2>
                  <p className="mt-4 text-base md:text-lg text-navy/65 leading-relaxed">
                    Cosmetic, restorative, and preventative dental care — including
                    veneers, implants, Invisalign, whitening, and full smile makeovers.
                  </p>
                  <Button
                    variant="outline-gold"
                    className="mt-8 pointer-events-none"
                  >
                    Explore dentistry
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <Link
                href="/services/aesthetic"
                className="group block rounded-[2rem] overflow-hidden border border-navy/5 bg-gradient-to-br from-beige/50 to-ivory shadow-soft hover:shadow-luxe transition-all duration-500"
              >
                <div className="p-10 md:p-14">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-navy-dark">
                    <Sparkles className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <h2 className="mt-8 font-display text-3xl md:text-4xl text-navy leading-tight group-hover:text-gold-dark transition-colors">
                    Aesthetic Medicine
                  </h2>
                  <p className="mt-4 text-base md:text-lg text-navy/65 leading-relaxed">
                    Botox, fillers, laser therapy, skin rejuvenation, peels,
                    microneedling, contouring, and year-long anti-aging programs.
                  </p>
                  <Button
                    variant="outline-gold"
                    className="mt-8 pointer-events-none"
                  >
                    Explore aesthetics
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </Link>
            </AnimatedSection>
          </div>
        </Container>
      </section>
    </>
  );
}
