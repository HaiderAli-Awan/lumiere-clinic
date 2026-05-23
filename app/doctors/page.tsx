import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, GraduationCap, Languages, Award } from "lucide-react";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SmartImage } from "@/components/shared/smart-image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/animated-section";
import { doctors } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the board-certified clinicians and aesthetic specialists behind Lumière Clinic — world-class expertise, refined bedside manner.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Team"
        title="World-class clinicians."
        description="Decades of focused expertise, drawn from the world's most respected institutions — selected as much for their warmth as for their skill."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Doctors" },
        ]}
      />

      <section className="py-12 md:py-20">
        <Container>
          <StaggerContainer
            staggerChildren={0.08}
            className="space-y-16 md:space-y-24"
          >
            {doctors.map((d, idx) => (
              <StaggerItem key={d.slug}>
                <article
                  className={`grid gap-10 lg:gap-16 lg:grid-cols-12 items-center ${
                    idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-beige shadow-luxe">
                      <SmartImage
                        src={d.image}
                        alt={d.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                        fallbackLabel={d.name.split(" ").pop()}
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
                      0{idx + 1} / 0{doctors.length}
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-navy leading-[1.05] tracking-tight">
                      {d.name}
                    </h2>
                    <p className="mt-2 text-base md:text-lg text-gold-dark font-medium">
                      {d.title}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {d.specialties.map((s) => (
                        <Badge key={s} variant="outline">
                          {s}
                        </Badge>
                      ))}
                    </div>

                    <p className="mt-6 text-base md:text-lg text-navy/70 leading-relaxed">
                      {d.bio}
                    </p>

                    <div className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-4">
                      <div>
                        <h3 className="text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
                          Credentials
                        </h3>
                        <ul className="space-y-2.5">
                          {d.credentials.map((c) => (
                            <li
                              key={c}
                              className="flex items-start gap-3 text-sm text-navy/75 leading-relaxed"
                            >
                              <GraduationCap className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
                          Practice
                        </h3>
                        <ul className="space-y-2.5">
                          <li className="flex items-start gap-3 text-sm text-navy/75 leading-relaxed">
                            <Award className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                            {d.experience}+ years of practice
                          </li>
                          <li className="flex items-start gap-3 text-sm text-navy/75 leading-relaxed">
                            <Languages className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                            Speaks {d.languages.join(", ")}
                          </li>
                        </ul>
                      </div>
                    </div>

                    <Button asChild variant="gold" className="mt-8">
                      <Link href={`/book?doctor=${d.slug}`}>
                        <Calendar className="h-4 w-4" />
                        Book with {d.name.split(" ").pop()}
                      </Link>
                    </Button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
