import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Heart } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Faq } from "@/components/sections/faq";
import { ServiceCard } from "@/components/cards/service-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { AnimatedSection } from "@/components/shared/animated-section";
import { dentistryServices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Advanced Dentistry",
  description:
    "From cosmetic dentistry and porcelain veneers to dental implants, Invisalign, and emergency care — comprehensive dental expertise at Lumière Clinic.",
};

export default function DentistryPage() {
  return (
    <>
      <PageHero
        eyebrow="Advanced Dentistry"
        title="Smile design, refined."
        description="Comprehensive dental excellence — preventative, restorative, and cosmetic — delivered by award-winning clinicians."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/dentistry" },
          { label: "Dentistry" },
        ]}
      />

      {/* Overview grid */}
      <section className="py-12 md:py-16 bg-beige/30">
        <Container>
          <div className="grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dentistryServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Container>
      </section>

      {/* Detail per service */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="In Detail"
            title="Every treatment, explained"
            description="Discover what to expect, who it suits, and how we deliver every dentistry treatment at Lumière."
          />
          <div className="mt-14 md:mt-20 space-y-20 md:space-y-28">
            {dentistryServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <AnimatedSection
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-28"
                >
                  <div className="grid gap-10 lg:gap-16 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-4 mb-5">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-navy-dark">
                          <Icon className="h-6 w-6" strokeWidth={1.5} />
                        </span>
                        <div className="text-xs uppercase tracking-[0.25em] text-gold-dark">
                          0{idx + 1} / 0{dentistryServices.length}
                        </div>
                      </div>
                      <h3 className="font-display text-3xl md:text-4xl text-navy leading-[1.1] tracking-tight">
                        {service.title}
                      </h3>
                      <p className="mt-5 text-base md:text-lg text-navy/70 leading-relaxed">
                        {service.overview}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.duration && (
                          <Badge variant="outline">
                            <Clock className="h-3 w-3" /> {service.duration}
                          </Badge>
                        )}
                        {service.recovery && (
                          <Badge variant="outline">
                            <Heart className="h-3 w-3" /> Recovery: {service.recovery}
                          </Badge>
                        )}
                      </div>

                      <h4 className="mt-8 text-xs uppercase tracking-[0.25em] text-gold-dark">
                        Benefits
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {service.benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-3 text-sm md:text-base text-navy/75"
                          >
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>

                      <Button asChild variant="gold" className="mt-8">
                        <Link href={`/book?service=${service.slug}`}>
                          Book this treatment
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>

                    <div className="lg:col-span-7">
                      <h4 className="text-xs uppercase tracking-[0.25em] text-gold-dark">
                        The Lumière Process
                      </h4>
                      <ol className="mt-4 grid sm:grid-cols-2 gap-4">
                        {service.steps.map((step, i) => (
                          <li
                            key={step.title}
                            className="relative rounded-2xl border border-navy/5 bg-ivory p-6 shadow-soft"
                          >
                            <span className="absolute -top-3 left-6 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-gradient text-xs font-medium text-navy-dark">
                              {i + 1}
                            </span>
                            <p className="font-display text-lg text-navy">
                              {step.title}
                            </p>
                            <p className="mt-2 text-sm text-navy/60 leading-relaxed">
                              {step.description}
                            </p>
                          </li>
                        ))}
                      </ol>

                      {service.faqs.length > 0 && (
                        <div className="mt-8 rounded-2xl border border-navy/5 bg-beige/30 px-6">
                          <Accordion type="single" collapsible>
                            {service.faqs.map((f, i) => (
                              <AccordionItem
                                key={i}
                                value={`f-${service.slug}-${i}`}
                              >
                                <AccordionTrigger className="text-base md:text-lg">
                                  {f.q}
                                </AccordionTrigger>
                                <AccordionContent>{f.a}</AccordionContent>
                              </AccordionItem>
                            ))}
                          </Accordion>
                        </div>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </Container>
      </section>

      <Faq />
      <CtaBanner />
    </>
  );
}
