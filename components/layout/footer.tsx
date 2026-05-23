import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

import { siteConfig } from "@/lib/site-config";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/shared/container";

const footerLinks = [
  {
    heading: "Clinic",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Doctors", href: "/doctors" },
      { label: "Gallery", href: "/gallery" },
      { label: "Reviews", href: "/testimonials" },
      { label: "Journal", href: "/blog" },
    ],
  },
  {
    heading: "Treatments",
    links: [
      { label: "Advanced Dentistry", href: "/services/dentistry" },
      { label: "Aesthetic Medicine", href: "/services/aesthetic" },
      { label: "Smile Design", href: "/services/dentistry#cosmetic-dentistry" },
      { label: "Injectables", href: "/services/aesthetic#botox" },
      { label: "Laser Treatments", href: "/services/aesthetic#laser-treatments" },
    ],
  },
  {
    heading: "Visit",
    links: [
      { label: "Book Appointment", href: "/book" },
      { label: "Contact", href: "/contact" },
      { label: "Financing", href: "/contact#financing" },
      { label: "Concierge", href: "/contact#concierge" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-navy text-ivory/80 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(184,153,104,0.10),transparent_45%)] pointer-events-none" />
      <Container className="relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 text-sm leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="flex items-start gap-3 hover:text-gold-light transition-colors"
              >
                <Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-start gap-3 hover:text-gold-light transition-colors"
              >
                <Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                {siteConfig.contact.email}
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                {siteConfig.contact.address.full}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-2">
              <SocialIcon href={siteConfig.social.instagram} label="Instagram">
                <Instagram className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href={siteConfig.social.facebook} label="Facebook">
                <Facebook className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href={siteConfig.social.linkedin} label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href={siteConfig.social.youtube} label="YouTube">
                <Youtube className="h-4 w-4" />
              </SocialIcon>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerLinks.map((group) => (
              <div key={group.heading}>
                <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
                  {group.heading}
                </p>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm hover:text-gold-light transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
              Hours
            </p>
            <ul className="space-y-3 text-sm">
              {siteConfig.contact.hours.map((row) => (
                <li key={row.day} className="flex items-start gap-3">
                  <Clock className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                  <span>
                    <span className="block text-ivory">{row.day}</span>
                    <span className="text-ivory/60">{row.time}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs uppercase tracking-[0.25em] text-gold mb-2">
              Emergency
            </p>
            <a
              href={`tel:${siteConfig.contact.emergency.replace(/[^\d+]/g, "")}`}
              className="text-sm font-medium hover:text-gold-light transition-colors"
            >
              {siteConfig.contact.emergency}
            </a>
          </div>
        </div>

        <hr className="my-10 border-ivory/10" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold-light transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-gold-light transition-colors">
              Terms
            </Link>
            <Link href="/accessibility" className="hover:text-gold-light transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 hover:bg-gold hover:text-navy-dark hover:border-gold transition-all"
    >
      {children}
    </a>
  );
}
