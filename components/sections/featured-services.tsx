import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { allServices } from "@/lib/data";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/cards/service-card";
import { Button } from "@/components/ui/button";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/animated-section";

export function FeaturedServices() {
  const featured = allServices.filter((s) => s.featured).slice(0, 8);

  return (
    <section className="py-20 md:py-28 bg-beige/30">
      <Container>
        <SectionHeading
          eyebrow="Signature Treatments"
          title="Care designed around you"
          description="From transformative smile makeovers to refined aesthetic medicine, every service is delivered with artistry and precision."
        />

        <StaggerContainer
          staggerChildren={0.06}
          className="mt-12 md:mt-16 grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featured.map((service) => (
            <StaggerItem key={service.slug}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button asChild variant="outline">
            <Link href="/services/dentistry">
              All Dentistry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/services/aesthetic">
              All Aesthetic
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
