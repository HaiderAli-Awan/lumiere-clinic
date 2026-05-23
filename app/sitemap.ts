import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site-config";
import { dentistryServices, aestheticServices, blogPosts } from "@/lib/data";

type Entry = {
  url: string;
  priority: number;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  lastModified?: Date;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const lastModified = new Date();

  const staticPages: Entry[] = [
    { url: "/", priority: 1, changeFrequency: "weekly" },
    { url: "/about", priority: 0.8, changeFrequency: "monthly" },
    { url: "/services", priority: 0.9, changeFrequency: "monthly" },
    { url: "/services/dentistry", priority: 0.9, changeFrequency: "monthly" },
    { url: "/services/aesthetic", priority: 0.9, changeFrequency: "monthly" },
    { url: "/doctors", priority: 0.8, changeFrequency: "monthly" },
    { url: "/gallery", priority: 0.7, changeFrequency: "monthly" },
    { url: "/testimonials", priority: 0.6, changeFrequency: "monthly" },
    { url: "/blog", priority: 0.6, changeFrequency: "weekly" },
    { url: "/book", priority: 0.9, changeFrequency: "yearly" },
    { url: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { url: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { url: "/terms", priority: 0.3, changeFrequency: "yearly" },
    { url: "/accessibility", priority: 0.3, changeFrequency: "yearly" },
  ];

  const dentistryAnchors: Entry[] = dentistryServices.map((s) => ({
    url: `/services/dentistry#${s.slug}`,
    priority: 0.6,
    changeFrequency: "monthly",
  }));

  const aestheticAnchors: Entry[] = aestheticServices.map((s) => ({
    url: `/services/aesthetic#${s.slug}`,
    priority: 0.6,
    changeFrequency: "monthly",
  }));

  const blogEntries: Entry[] = blogPosts.map((p) => ({
    url: `/blog/${p.slug}`,
    priority: 0.5,
    changeFrequency: "monthly",
    lastModified: new Date(p.date),
  }));

  return [
    ...staticPages,
    ...dentistryAnchors,
    ...aestheticAnchors,
    ...blogEntries,
  ].map((entry) => ({
    url: `${base}${entry.url}`,
    lastModified: entry.lastModified ?? lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
