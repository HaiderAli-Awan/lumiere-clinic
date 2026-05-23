import type { Metadata } from "next";
import { Star } from "lucide-react";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import {
  StaggerContainer,
  StaggerItem,
  AnimatedSection,
} from "@/components/shared/animated-section";
import { testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Patient Reviews",
  description:
    "Read what Lumière Clinic patients say about their dental and aesthetic transformations.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient Stories"
        title="Words from our members."
        description="More than a thousand five-star reviews — a few of our favorites below."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Reviews" },
        ]}
      />

      {/* Rating summary */}
      <section className="pb-12">
        <Container size="narrow">
          <AnimatedSection className="rounded-3xl border border-navy/5 bg-ivory shadow-soft p-8 md:p-10 text-center">
            <div className="flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-gold text-gold" />
              ))}
            </div>
            <p className="mt-4 font-display text-5xl text-navy leading-none">
              4.98<span className="text-2xl text-navy/40">/5</span>
            </p>
            <p className="mt-3 text-sm text-navy/60">
              Based on 1,247 verified patient reviews across Google, Yelp & RealSelf
            </p>
          </AnimatedSection>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <StaggerContainer
            staggerChildren={0.06}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {testimonials.map((t) => (
              <StaggerItem key={t.id}>
                <TestimonialCard testimonial={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
