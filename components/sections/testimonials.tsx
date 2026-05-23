import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { testimonials } from "@/lib/data";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Button } from "@/components/ui/button";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/animated-section";

export function Testimonials() {
  const featured = testimonials.slice(0, 3);

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-beige/40 via-ivory to-beige/30" />

      <Container>
        <SectionHeading
          eyebrow="Patient Stories"
          title="Words from our members"
          description="Real reflections from those who have entrusted us with their care."
        />

        <StaggerContainer
          staggerChildren={0.08}
          className="mt-12 md:mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((t) => (
            <StaggerItem key={t.id}>
              <TestimonialCard testimonial={t} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 flex justify-center">
          <Button asChild variant="outline">
            <Link href="/testimonials">
              All reviews
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
