import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";

import { generalFaqs, type FAQ } from "@/lib/data";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/shared/animated-section";

interface FaqProps {
  items?: FAQ[];
  eyebrow?: string;
  title?: string;
  description?: string;
  showCta?: boolean;
}

export function Faq({
  items = generalFaqs,
  eyebrow = "Frequently Asked",
  title = "Questions, answered",
  description = "Everything you need to know before your first visit. Don't see what you're looking for? Our concierge team is one message away.",
  showCta = true,
}: FaqProps) {
  return (
    <section className="py-20 md:py-28 bg-ivory">
      <Container size="narrow">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <AnimatedSection className="mt-12 md:mt-16 rounded-3xl border border-navy/8 bg-beige/30 p-2 md:p-4">
          <Accordion type="single" collapsible className="px-4 md:px-6">
            {items.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>

        {showCta && (
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="inline-flex items-center gap-2 text-sm text-navy/65">
              <HelpCircle className="h-4 w-4 text-gold" />
              Still have questions?
            </p>
            <Button asChild variant="outline-gold" size="sm">
              <Link href="/contact">
                Contact our concierge
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
