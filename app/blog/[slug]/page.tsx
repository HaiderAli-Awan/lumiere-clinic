import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";

import { Container } from "@/components/shared/container";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/shared/smart-image";
import { BlogCard } from "@/components/cards/blog-card";
import { blogPosts } from "@/lib/data";
import { formatDate } from "@/lib/utils";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [post.image],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  return (
    <>
      <article className="pt-32 pb-16 md:pt-40 md:pb-20">
        <Container size="narrow">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-navy/60 hover:text-navy transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Journal
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <Badge variant="gold">{post.category}</Badge>
            <span className="inline-flex items-center gap-1.5 text-xs text-navy/55">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-navy/55">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime} min read
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.05] tracking-tight">
            {post.title}
          </h1>

          <p className="mt-6 text-lg md:text-xl text-navy/70 leading-relaxed">
            {post.excerpt}
          </p>

          <p className="mt-6 text-sm text-navy/55">
            By{" "}
            <span className="font-medium text-navy">{post.author}</span>
          </p>
        </Container>

        <Container size="narrow" className="mt-12">
          <div className="relative aspect-[16/9] rounded-[2rem] overflow-hidden bg-beige shadow-luxe">
            <SmartImage
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
              fallbackLabel={post.category}
            />
          </div>
        </Container>

        <Container size="narrow" className="mt-12 md:mt-16">
          <div className="prose prose-lg max-w-none [&_h2]:font-display [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:text-navy [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:font-display [&_h3]:text-xl [&_h3]:text-navy [&_h3]:mt-8 [&_p]:text-navy/75 [&_p]:leading-relaxed [&_p]:my-5 [&_ul]:text-navy/75 [&_li]:my-2 [&_strong]:text-navy">
            <p>
              At Lumière, we believe every patient deserves a thoughtful,
              evidence-based explanation of the choices ahead of them. This
              article is part of our ongoing series sharing clinical insight
              from our specialists.
            </p>

            <h2>What you need to know</h2>
            <p>
              The science behind modern dental and aesthetic medicine has
              advanced dramatically in the past decade. Procedures that once
              required weeks of recovery now offer same-day results, and
              materials available today rival natural tissue in both function
              and appearance.
            </p>

            <p>
              Whether you are considering a single treatment or a comprehensive
              plan, the most important step is a conversation with a clinician
              who understands your goals, your anatomy, and your lifestyle.
            </p>

            <h2>How we approach this at Lumière</h2>
            <p>
              Every patient journey begins the same way: an unhurried
              consultation where we listen first, then plan. Treatments are
              designed around three principles —{" "}
              <strong>artistry, discretion, and lasting wellness</strong> — not
              around what is trending or quickest to deliver.
            </p>

            <ul>
              <li>Digital imaging and 3D analysis for precision planning</li>
              <li>Premium materials sourced from elite global partners</li>
              <li>Conservative, expression-preserving aesthetic philosophy</li>
              <li>Maintenance programs to protect your investment</li>
            </ul>

            <h2>Next steps</h2>
            <p>
              If this article resonates with you, the best way to learn more is
              to schedule a complimentary consultation. Our concierge team will
              match you with the right specialist and answer any questions
              before your first visit.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-navy/5 bg-beige/30 p-6 md:p-8">
            <div>
              <p className="font-display text-xl text-navy">
                Ready to take the next step?
              </p>
              <p className="text-sm text-navy/60 mt-1">
                Book a complimentary consultation today.
              </p>
            </div>
            <Button asChild variant="gold">
              <Link href="/book">Book consultation</Link>
            </Button>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="py-16 md:py-20 bg-beige/30">
          <Container>
            <h2 className="font-display text-3xl md:text-4xl text-navy mb-10 text-center">
              You might also enjoy
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
