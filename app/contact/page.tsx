import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Lumière Clinic — call, message, or visit our Beverly Hills location.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="We&rsquo;d love to hear from you."
        description="Send a message, call, or stop by — our concierge team is here Monday through Saturday."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="pb-20 md:pb-28">
        <Container>
          <div className="grid gap-10 lg:gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <ContactItem
                icon={<Phone className="h-5 w-5" strokeWidth={1.5} />}
                label="Call us"
                primary={siteConfig.contact.phone}
                href={`tel:${siteConfig.contact.phoneRaw}`}
                secondary={`Emergency: ${siteConfig.contact.emergency}`}
              />
              <ContactItem
                icon={<Mail className="h-5 w-5" strokeWidth={1.5} />}
                label="Email"
                primary={siteConfig.contact.email}
                href={`mailto:${siteConfig.contact.email}`}
                secondary="We reply within 24 hours"
              />
              <ContactItem
                icon={<MessageCircle className="h-5 w-5" strokeWidth={1.5} />}
                label="WhatsApp"
                primary="Message our concierge"
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                external
                secondary="Mon–Sat · 9am – 7pm PT"
              />
              <ContactItem
                icon={<MapPin className="h-5 w-5" strokeWidth={1.5} />}
                label="Visit"
                primary={siteConfig.contact.address.street}
                secondary={`${siteConfig.contact.address.city}, ${siteConfig.contact.address.state} ${siteConfig.contact.address.zip}`}
              />

              <div className="rounded-3xl border border-navy/5 bg-ivory shadow-soft overflow-hidden">
                <div className="flex items-center gap-3 p-6 pb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                    <Clock className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="font-display text-lg text-navy">Hours</h3>
                </div>
                <ul className="px-6 pb-6 space-y-2 text-sm">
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
              </div>
            </aside>
          </div>

          {/* Map placeholder */}
          <div className="mt-16 md:mt-20 rounded-3xl overflow-hidden border border-navy/5 bg-beige shadow-soft">
            <div className="relative aspect-[16/7] bg-gradient-to-br from-beige via-sand/40 to-ivory">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(184,153,104,0.25),transparent_55%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-navy-dark shadow-luxe">
                    <MapPin className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <p className="mt-4 font-display text-2xl md:text-3xl text-navy">
                    {siteConfig.contact.address.city}
                  </p>
                  <p className="mt-1 text-sm text-navy/55">
                    {siteConfig.contact.address.full}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function ContactItem({
  icon,
  label,
  primary,
  secondary,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  primary: string;
  secondary?: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-3xl border border-navy/5 bg-ivory p-6 shadow-soft transition-all duration-300 hover:shadow-elegant hover:border-gold/30">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold-dark">
        {icon}
      </span>
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-gold-dark mb-1.5">
          {label}
        </p>
        <p className="font-display text-lg text-navy leading-tight">
          {primary}
        </p>
        {secondary && (
          <p className="mt-1.5 text-xs text-navy/55">{secondary}</p>
        )}
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="block"
    >
      {content}
    </a>
  );
}
