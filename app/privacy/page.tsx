import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Lumière Clinic collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your privacy is fundamental to our practice. This page explains what we collect and how we protect it."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy" },
        ]}
      />

      <section className="pb-20 md:pb-28">
        <Container size="narrow">
          <article className="prose prose-lg max-w-none [&_h2]:font-display [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:text-navy [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-navy/70 [&_p]:leading-relaxed [&_ul]:text-navy/70 [&_li]:my-1.5">
            <p className="text-sm text-navy/55">
              Last updated: November 12, 2024
            </p>

            <h2>1. Information We Collect</h2>
            <p>
              We collect information you provide directly to us, including your
              name, contact details, medical history, and any preferences shared
              during consultation or booking.
            </p>

            <h2>2. How We Use Your Information</h2>
            <ul>
              <li>To schedule and provide your treatments</li>
              <li>To communicate about appointments and care</li>
              <li>To improve our services and patient experience</li>
              <li>To comply with regulatory requirements (HIPAA, etc.)</li>
            </ul>

            <h2>3. Sharing of Information</h2>
            <p>
              We never sell your personal information. Limited sharing occurs
              only with: (a) our clinical team for care delivery, (b) trusted
              third-party processors under strict confidentiality, and (c) when
              legally required.
            </p>

            <h2>4. Data Security</h2>
            <p>
              We maintain HIPAA-compliant safeguards including encryption at
              rest and in transit, access controls, and regular security audits.
            </p>

            <h2>5. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your
              information at any time by contacting our privacy officer.
            </p>

            <h2>6. Contact Us</h2>
            <p>
              For privacy-related questions, please email{" "}
              <a
                href="mailto:privacy@lumiereclinic.com"
                className="text-gold-dark underline underline-offset-2"
              >
                privacy@lumiereclinic.com
              </a>
              .
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
