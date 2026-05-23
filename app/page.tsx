import { Hero } from "@/components/sections/hero";
import { TrustBadges } from "@/components/sections/trust-badges";
import { FeaturedServices } from "@/components/sections/featured-services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { DoctorIntro } from "@/components/sections/doctor-intro";
import { Testimonials } from "@/components/sections/testimonials";
import { Technology } from "@/components/sections/technology";
import { Faq } from "@/components/sections/faq";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <FeaturedServices />
      <WhyChooseUs />
      <DoctorIntro />
      <Testimonials />
      <Technology />
      <Faq />
      <CtaBanner />
    </>
  );
}
