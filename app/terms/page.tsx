import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing your use of Lumière Clinic services and website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms" },
        ]}
      />

      <section className="pb-20 md:pb-28">
        <Container size="narrow">
          <article className="prose prose-lg max-w-none [&_h2]:font-display [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:text-navy [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-navy/70 [&_p]:leading-relaxed [&_ul]:text-navy/70 [&_li]:my-1.5">
            <p className="text-sm text-navy/55">
              Last updated: November 12, 2024
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing this website or using our services, you agree to these
              Terms of Service in full.
            </p>

            <h2>2. Medical Disclaimer</h2>
            <p>
              Content on this website is for informational purposes only and does
              not constitute medical advice. Always consult a qualified clinician
              before beginning any treatment.
            </p>

            <h2>3. Appointments &amp; Cancellations</h2>
            <p>
              We require 48 hours notice for cancellations or rescheduling.
              Late-cancellation fees may apply per our membership agreement.
            </p>

            <h2>4. Payment Terms</h2>
            <p>
              Payment is due at time of service unless otherwise arranged through
              our financing partners (CareCredit, Cherry).
            </p>

            <h2>5. Intellectual Property</h2>
            <p>
              All content on this site is the property of Lumière Clinic and
              protected by applicable copyright laws.
            </p>

            <h2>6. Limitation of Liability</h2>
            <p>
              Lumière Clinic is not liable for indirect or consequential damages
              arising from your use of this website beyond the scope of
              applicable consumer-protection laws.
            </p>

            <h2>7. Changes</h2>
            <p>
              We may update these terms periodically; continued use of our
              services constitutes acceptance of changes.
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
