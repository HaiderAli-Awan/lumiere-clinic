"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Sparkles, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/shared/container";
import { SmartImage } from "@/components/shared/smart-image";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 lg:pt-44 lg:pb-32">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-ivory via-beige/40 to-ivory" />
        <div className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-gold/8 blur-3xl" />
        <div className="absolute top-40 -right-32 h-[480px] w-[480px] rounded-full bg-navy/5 blur-3xl" />
      </div>

      <Container>
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              <Badge variant="gold" className="mb-6">
                <Sparkles className="h-3 w-3" />
                Beverly Hills Premier Clinic
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-navy leading-[1.02] tracking-tight"
            >
              Premium <span className="italic text-gold-dark">Dentistry</span> &
              Aesthetic Care
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 text-lg text-navy/65 leading-relaxed max-w-xl"
            >
              World-class clinicians, advanced technology, and a discreet
              members-only environment — where lasting results meet refined care.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button asChild variant="gold" size="lg">
                <Link href="/book">
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services/dentistry">
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex items-center gap-6 pt-6 border-t border-navy/10"
            >
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-navy/55">
                  <span className="font-medium text-navy">4.98</span> · 1,200+ reviews
                </p>
              </div>
              <div className="h-10 w-px bg-navy/10" />
              <div>
                <p className="font-display text-2xl text-navy leading-none">
                  20+
                </p>
                <p className="mt-1.5 text-xs text-navy/55">years of excellence</p>
              </div>
              <div className="h-10 w-px bg-navy/10 hidden sm:block" />
              <div className="hidden sm:block">
                <p className="font-display text-2xl text-navy leading-none">
                  12k+
                </p>
                <p className="mt-1.5 text-xs text-navy/55">happy patients</p>
              </div>
            </motion.div>
          </div>

          {/* Hero visual */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative aspect-[5/6] md:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-luxe bg-beige">
                <SmartImage
                  src="/images/hero-main.jpg"
                  alt="Patient enjoying premium clinic experience"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover"
                  fallbackLabel="Premium Care"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/40 to-transparent" />
              </div>

              {/* Floating card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="absolute -left-3 md:-left-8 bottom-12 rounded-2xl border border-navy/5 bg-ivory p-4 shadow-elegant max-w-[180px]"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-gold-dark mb-1">
                  Today
                </p>
                <p className="font-display text-2xl text-navy leading-none">
                  98%
                </p>
                <p className="mt-1.5 text-xs text-navy/55 leading-snug">
                  Patient satisfaction across all treatments
                </p>
              </motion.div>

              {/* Floating card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.85 }}
                className="absolute -right-3 md:-right-6 top-10 rounded-2xl border border-navy/5 bg-ivory/95 backdrop-blur p-4 shadow-elegant max-w-[200px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15">
                    <Sparkles className="h-4 w-4 text-gold-dark" />
                  </span>
                  <p className="text-xs font-medium text-navy">Featured</p>
                </div>
                <p className="font-display text-base text-navy leading-snug">
                  Smile Design & Veneers
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
