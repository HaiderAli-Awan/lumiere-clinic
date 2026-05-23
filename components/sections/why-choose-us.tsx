import {
  Award,
  ShieldCheck,
  Microscope,
  HeartHandshake,
  Sparkles,
  Clock,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/animated-section";

const reasons = [
  {
    icon: Award,
    title: "Board-Certified Experts",
    description:
      "Every clinician is board-certified with decades of advanced training in their specialty.",
  },
  {
    icon: Microscope,
    title: "Cutting-Edge Technology",
    description:
      "Cone-beam imaging, digital scanners, and the latest aesthetic devices in every operatory.",
  },
  {
    icon: ShieldCheck,
    title: "Hospital-Grade Safety",
    description:
      "AAAHC-accredited sterilization protocols and meticulous patient safety standards.",
  },
  {
    icon: HeartHandshake,
    title: "Concierge Experience",
    description:
      "From welcome to follow-up, every detail is designed for comfort and discretion.",
  },
  {
    icon: Sparkles,
    title: "Aesthetic Artistry",
    description:
      "Treatment design rooted in facial harmony, personality, and timeless beauty.",
  },
  {
    icon: Clock,
    title: "Lifetime Care",
    description:
      "Comprehensive maintenance programs to protect your investment for the long term.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="The Lumière Difference"
          title="Where excellence meets elegance"
          description="Six pillars of care that define every interaction at our clinic."
        />

        <StaggerContainer
          staggerChildren={0.05}
          className="mt-12 md:mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {reasons.map((r) => (
            <StaggerItem key={r.title} className="group">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-beige text-gold-dark transition-all duration-300 group-hover:bg-gold-gradient group-hover:text-navy-dark group-hover:rotate-6">
                <r.icon className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-display text-xl md:text-2xl text-navy leading-tight">
                {r.title}
              </h3>
              <p className="mt-3 text-base text-navy/65 leading-relaxed">
                {r.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
