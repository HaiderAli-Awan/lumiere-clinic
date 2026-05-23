import { trustBadges } from "@/lib/data";
import { Container } from "@/components/shared/container";
import { AnimatedSection } from "@/components/shared/animated-section";

export function TrustBadges() {
  return (
    <section className="py-12 md:py-16 border-y border-navy/5 bg-ivory">
      <Container>
        <AnimatedSection>
          <p className="text-center text-xs uppercase tracking-[0.3em] text-navy/45 mb-8">
            Accredited & Recognized
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-6 items-center">
            {trustBadges.map((badge) => (
              <div
                key={badge.name}
                className="flex flex-col items-center text-center group"
              >
                <p className="font-display text-2xl md:text-3xl text-navy/70 group-hover:text-navy transition-colors tracking-tight">
                  {badge.name}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-navy/40">
                  {badge.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
