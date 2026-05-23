import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Quote, Leaf, Diamond, Heart } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/sections/cta-banner";
import { DoctorCard } from "@/components/cards/doctor-card";
import { doctors } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Lumière Clinic blends world-class clinical expertise with a discreet, members-only experience. Discover the story behind our practice.",
};

const values = [
  {
    icon: Diamond,
    title: "Artistry",
    description:
      "We believe great care is also great art — every smile, every contour considered.",
  },
  {
    icon: Heart,
    title: "Discretion",
    description:
      "A private, members-only setting where every visit feels personal and unhurried.",
  },
  {
    icon: Leaf,
    title: "Wellness",
    description:
      "Care that supports your long-term health, not just immediate aesthetic results.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="A different kind of clinic."
        description="Lumière was founded on a simple belief: that exceptional healthcare deserves an equally exceptional experience."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      {/* Story section */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:gap-20 lg:grid-cols-12 items-center">
            <AnimatedSection direction="left" className="lg:col-span-6">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-beige shadow-luxe">
                <SmartImage
                  src="/images/about-clinic.jpg"
                  alt="Lumière Clinic interior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  fallbackLabel="Our Clinic"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.25em] text-gold-dark mb-4">
                Founded in 2004
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-navy leading-[1.1] tracking-tight">
                Two decades of refined care.
              </h2>
              <div className="mt-6 space-y-5 text-base md:text-lg text-navy/70 leading-relaxed">
                <p>
                  What began as a single boutique practice has grown into a
                  multidisciplinary clinic serving thousands of discerning
                  patients — yet our philosophy remains unchanged.
                </p>
                <p>
                  We believe in unhurried consultations, premium materials,
                  evidence-based protocols, and the kind of artistry that comes
                  only from decades of focused practice.
                </p>
                <p>
                  Whether you visit us for an initial consultation or a complex
                  full-mouth reconstruction, you will be met with the same
                  precision and care our long-term members have come to expect.
                </p>
              </div>
              <Button asChild variant="outline-gold" className="mt-8">
                <Link href="/doctors">
                  Meet our clinicians
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <Stats />

      {/* Values */}
      <section className="py-20 md:py-28 bg-beige/30">
        <Container>
          <SectionHeading
            eyebrow="Our Values"
            title="Three principles, lived daily"
            description="Every decision — from how we design treatment plans to which materials we choose — flows from these three commitments."
          />
          <div className="mt-14 md:mt-18 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-navy/5 bg-ivory p-8 md:p-10 shadow-soft">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 text-gold-dark">
                    <v.icon className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-navy leading-tight">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-base text-navy/65 leading-relaxed">
                    {v.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Founder quote */}
      <section className="py-20 md:py-28">
        <Container size="narrow">
          <AnimatedSection className="relative">
            <Quote
              className="absolute -top-2 -left-2 h-16 w-16 text-gold/15"
              aria-hidden
            />
            <blockquote className="relative font-display text-2xl md:text-3xl lg:text-4xl text-navy leading-snug tracking-tight text-center max-w-3xl mx-auto">
              &ldquo;We do not chase trends. We pursue what is timeless — for
              our craft, for our materials, and most importantly, for the
              people who place their trust in us.&rdquo;
            </blockquote>
            <p className="mt-8 text-center text-sm font-medium text-gold-dark">
              — Dr. Amelia Laurent, Founder
            </p>
          </AnimatedSection>
        </Container>
      </section>

      {/* Doctors preview */}
      <section className="py-20 md:py-28 bg-beige/30">
        <Container>
          <SectionHeading
            eyebrow="Our Team"
            title="World-class clinicians"
            description="Each member of our team is selected for both expertise and the warmth that defines a Lumière visit."
          />
          <div className="mt-12 md:mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((d) => (
              <DoctorCard key={d.slug} doctor={d} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button asChild variant="outline">
              <Link href="/doctors">
                See full profiles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  );
}
