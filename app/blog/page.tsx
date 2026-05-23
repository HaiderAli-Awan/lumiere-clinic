"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { BlogCard } from "@/components/cards/blog-card";
import { Input } from "@/components/ui/input";
import { blogPosts } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Dental Health",
  "Cosmetic Care",
  "Recovery Tips",
  "FAQ Education",
] as const;

type Category = (typeof categories)[number];

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<Category>("All");

  const filtered = useMemo(() => {
    return blogPosts.filter((p) => {
      const matchesCat = activeCat === "All" || p.category === activeCat;
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [query, activeCat]);

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Insights & education."
        description="Evidence-based guidance from our clinicians — covering treatment, recovery, prevention, and the science of looking your best."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Journal" },
        ]}
      />

      <section className="pb-16">
        <Container>
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={cn(
                    "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-all",
                    activeCat === cat
                      ? "bg-navy text-ivory shadow-soft"
                      : "bg-beige text-navy/70 hover:bg-sand hover:text-navy"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/40" />
              <Input
                type="search"
                placeholder="Search articles…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-11"
              />
            </div>
          </div>

          <motion.div
            layout
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((post) => (
                <motion.div
                  key={post.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.25 }}
                >
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center text-navy/55 py-20">
              No articles match your search.
            </p>
          )}
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
