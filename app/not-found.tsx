import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-beige/40 via-ivory to-ivory" />
      <div className="absolute -top-20 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-gold/10 blur-3xl" />

      <Container size="narrow">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-dark mb-5">
            Error 404
          </p>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-navy leading-[1] tracking-tight">
            Page not found
          </h1>
          <p className="mt-6 text-base md:text-lg text-navy/65 leading-relaxed max-w-lg mx-auto">
            We can&rsquo;t seem to find what you&rsquo;re looking for. The page may
            have moved or never existed.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/">
                <Home className="h-4 w-4" />
                Back to home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">
                Contact us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
