import Link from "next/link";
import { Clock, ArrowUpRight } from "lucide-react";

import type { BlogPost } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { SmartImage } from "@/components/shared/smart-image";
import { formatDate, cn } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
  className?: string;
  featured?: boolean;
}

export function BlogCard({ post, className, featured }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl border border-navy/5 bg-ivory shadow-soft transition-all duration-500 hover:shadow-luxe hover:-translate-y-1",
        featured && "md:flex-row md:col-span-2",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-beige",
          featured ? "md:w-1/2 aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"
        )}
      >
        <SmartImage
          src={post.image}
          alt={post.title}
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          fallbackLabel={post.category}
        />
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col p-6 md:p-7",
          featured && "md:p-8 lg:p-10"
        )}
      >
        <div className="flex items-center gap-3 text-xs">
          <Badge variant="gold">{post.category}</Badge>
          <span className="text-navy/50">{formatDate(post.date)}</span>
        </div>
        <h3
          className={cn(
            "mt-4 font-display text-navy leading-snug group-hover:text-gold-dark transition-colors",
            featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
          )}
        >
          {post.title}
        </h3>
        <p className="mt-3 text-sm md:text-base text-navy/65 leading-relaxed line-clamp-3 flex-1">
          {post.excerpt}
        </p>
        <div className="mt-6 flex items-center justify-between text-xs text-navy/55">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime} min read
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-navy group-hover:text-gold-dark transition-colors">
            Read more
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
          </span>
        </div>
      </div>
    </Link>
  );
}
