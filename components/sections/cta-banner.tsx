import Link from "next/link";
import { Calendar, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/shared/animated-section";
import { siteConfig } from "@/lib/site-config";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function CtaBanner({
  eyebrow = "Begin Your Journey",
  title = "Your most radiant self awaits.",
  description = "Schedule a private consultation with our concierge team — initial visits are complimentary for new members.",
}: CtaBannerProps) {
  return (
    <section className="py-16 md:py-24 bg-ivory">
      <Container>
        <AnimatedSection className="relative overflow-hidden rounded-[2.5rem] bg-navy px-6 py-16 md:px-16 md:py-20 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(184,153,104,0.20),transparent_50%)]" />
          <div className="absolute -top-32 -right-32 h-[400px] w-[400px] rounded-full bg-gold/10 blur-3xl" />

          <div className="relative max-w-3xl mx-auto text-center">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-gold-light mb-5">
              <span className="h-px w-8 bg-gold" />
              {eyebrow}
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ivory leading-[1.1] tracking-tight">
              {title}
            </h2>
            <p className="mt-5 text-base md:text-lg text-ivory/70 leading-relaxed max-w-2xl mx-auto">
              {description}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button asChild variant="gold" size="lg">
                <Link href="/book">
                  <Calendar className="h-4 w-4" />
                  Book Consultation
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-ivory/20 bg-transparent text-ivory hover:bg-ivory hover:text-navy"
              >
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Concierge
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-ivory/20 bg-transparent text-ivory hover:bg-ivory hover:text-navy"
              >
                <a href={`tel:${siteConfig.contact.phoneRaw}`}>
                  <Phone className="h-4 w-4" />
                  Call Clinic
                </a>
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
