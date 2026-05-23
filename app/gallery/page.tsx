"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { GalleryCard } from "@/components/cards/gallery-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { galleryCases } from "@/lib/data";

type Filter = "all" | "dentistry" | "aesthetic";

export default function GalleryPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(() => {
    if (filter === "all") return galleryCases;
    return galleryCases.filter((c) => c.category === filter);
  }, [filter]);

  return (
    <>
      <PageHero
        eyebrow="Before & After"
        title="Real patients, real results."
        description="Drag the slider on any case to compare. All transformations shown with patient consent."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery" },
        ]}
      />

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="flex justify-center mb-12">
            <Tabs
              value={filter}
              onValueChange={(v) => setFilter(v as Filter)}
            >
              <TabsList>
                <TabsTrigger value="all">All Cases</TabsTrigger>
                <TabsTrigger value="dentistry">Dentistry</TabsTrigger>
                <TabsTrigger value="aesthetic">Aesthetic</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <motion.div
            layout
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((c) => (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <GalleryCard case_={c} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {visible.length === 0 && (
            <p className="text-center text-navy/55 py-16">
              No cases found in this category yet.
            </p>
          )}

          <p className="mt-12 text-center text-xs text-navy/45 max-w-xl mx-auto">
            Results vary by individual. Images displayed are real patients of
            Lumière Clinic, used with explicit written consent. No image has
            been digitally altered beyond standard color correction.
          </p>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
