import type { Metadata } from "next";
import { Clock, MapPin, Phone, MessageCircle, Sparkles } from "lucide-react";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { BookingForm } from "@/components/forms/booking-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Schedule a complimentary consultation with our concierge team. We'll confirm your appointment within one business day.",
};

interface BookPageProps {
  searchParams: Promise<{ service?: string; doctor?: string }>;
}

export default async function BookPage({ searchParams }: BookPageProps) {
  const params = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Book Appointment"
        title="Begin your journey."
        description="Initial consultations are complimentary for new members. Tell us a little about you — our concierge team will handle the rest."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book" },
        ]}
      />

      <section className="pb-20 md:pb-28">
        <Container>
          <div className="grid gap-10 lg:gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BookingForm
                defaultService={params.service}
                defaultDoctor={params.doctor}
              />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <InfoCard
                icon={<Sparkles className="h-5 w-5" strokeWidth={1.5} />}
                title="What to expect"
              >
                <ul className="space-y-3 text-sm text-navy/65 leading-relaxed">
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    60-minute consultation with your specialist
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    Full medical &amp; aesthetic history review
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    Personalized treatment recommendations
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    Transparent pricing &amp; financing options
                  </li>
                </ul>
              </InfoCard>

              <InfoCard
                icon={<Clock className="h-5 w-5" strokeWidth={1.5} />}
                title="Hours"
              >
                <ul className="space-y-2 text-sm">
                  {siteConfig.contact.hours.map((row) => (
                    <li
                      key={row.day}
                      className="flex items-center justify-between"
                    >
                      <span className="text-navy/70">{row.day}</span>
                      <span className="font-medium text-navy">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </InfoCard>

              <InfoCard
                icon={<MapPin className="h-5 w-5" strokeWidth={1.5} />}
                title="Visit Us"
              >
                <p className="text-sm text-navy/70 leading-relaxed">
                  {siteConfig.contact.address.full}
                </p>
                <p className="mt-3 text-xs text-navy/55">
                  Complimentary valet parking available
                </p>
              </InfoCard>

              <div className="rounded-3xl border border-gold/20 bg-gold/5 p-6 md:p-7">
                <p className="font-display text-lg text-navy mb-4">
                  Prefer to chat?
                </p>
                <div className="space-y-3">
                  <a
                    href={`tel:${siteConfig.contact.phoneRaw}`}
                    className="flex items-center gap-3 text-sm text-navy hover:text-gold-dark transition-colors"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-gold-dark">
                      <Phone className="h-4 w-4" />
                    </span>
                    {siteConfig.contact.phone}
                  </a>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-navy hover:text-gold-dark transition-colors"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-gold-dark">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    WhatsApp concierge
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-navy/5 bg-ivory p-6 md:p-7 shadow-soft">
      <div className="flex items-center gap-3 mb-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
          {icon}
        </span>
        <h3 className="font-display text-lg text-navy">{title}</h3>
      </div>
      {children}
    </div>
  );
}
