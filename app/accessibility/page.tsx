import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "Lumière Clinic's commitment to digital and physical accessibility.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Commitment"
        title="Accessibility"
        description="We believe luxury care should be available to everyone — including how this website works."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Accessibility" },
        ]}
      />

      <section className="pb-20 md:pb-28">
        <Container size="narrow">
          <article className="prose prose-lg max-w-none [&_h2]:font-display [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:text-navy [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-navy/70 [&_p]:leading-relaxed [&_ul]:text-navy/70 [&_li]:my-1.5">
            <h2>Our Commitment</h2>
            <p>
              Lumière Clinic is committed to ensuring digital accessibility for
              people with disabilities. We are continually improving the user
              experience for everyone and applying relevant accessibility
              standards.
            </p>

            <h2>Conformance Status</h2>
            <p>
              We aim to conform to the Web Content Accessibility Guidelines
              (WCAG) 2.1, Level AA. This website also respects the user&rsquo;s{" "}
              <code className="rounded bg-beige px-1.5 py-0.5 text-sm">
                prefers-reduced-motion
              </code>{" "}
              setting.
            </p>

            <h2>In-Clinic Accessibility</h2>
            <ul>
              <li>Wheelchair-accessible entrance and operatories</li>
              <li>ADA-compliant restrooms</li>
              <li>Sign language interpretation available with advance notice</li>
              <li>Large-print and braille documentation upon request</li>
              <li>Sensory-friendly appointment scheduling</li>
            </ul>

            <h2>Feedback</h2>
            <p>
              If you encounter an accessibility barrier on our site or at our
              clinic, please contact us at{" "}
              <a
                href="mailto:access@lumiereclinic.com"
                className="text-gold-dark underline underline-offset-2"
              >
                access@lumiereclinic.com
              </a>
              . We aim to respond within 2 business days.
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
