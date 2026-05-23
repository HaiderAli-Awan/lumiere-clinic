import { Cpu } from "lucide-react";

import { technologies } from "@/lib/data";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/animated-section";

export function Technology() {
  return (
    <section className="py-20 md:py-28 bg-navy text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(184,153,104,0.12),transparent_45%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_85%,rgba(184,153,104,0.08),transparent_45%)] pointer-events-none" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Technology"
          title="Precision instruments. Refined outcomes."
          description="We invest in the world's most advanced diagnostic and treatment platforms, because better tools enable better art."
          titleClassName="text-ivory"
          className="[&_p:last-child]:text-ivory/60"
        />

        <StaggerContainer
          staggerChildren={0.06}
          className="mt-14 md:mt-18 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {technologies.map((t) => (
            <StaggerItem key={t.name}>
              <div className="group flex items-start gap-5 rounded-3xl border border-ivory/10 bg-ivory/[0.03] backdrop-blur-sm p-6 transition-all duration-500 hover:border-gold/40 hover:bg-ivory/[0.06]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold-light group-hover:bg-gold-gradient group-hover:text-navy-dark transition-all duration-300">
                  <Cpu className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-xl text-ivory leading-snug">
                    {t.name}
                  </h3>
                  <p className="mt-2 text-sm text-ivory/60 leading-relaxed">
                    {t.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
