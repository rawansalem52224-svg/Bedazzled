"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogPost } from "@/lib/data";
import { blogCategories } from "@/lib/data";

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const categoryStyles: Record<BlogCategory, string> = {
  "Our Story": "bg-peach text-berry-600",
  Impact: "bg-sky text-sky-deep",
  Community: "bg-pink text-pink-deep",
  Advocacy: "bg-plum-100 text-plum-700",
  "Behind the Craft": "bg-gold-300 text-gold-700",
};

export function BlogCategoryFilter({ posts }: { posts: BlogPost[] }) {
  const [active, setActive] = useState<BlogCategory | "All">("All");

  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <div>
      <div role="tablist" aria-label="Story categories" className="flex flex-wrap gap-2">
        <button
          type="button"
          role="tab"
          aria-selected={active === "All"}
          onClick={() => setActive("All")}
          className={cn(
            "rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors duration-200 cursor-pointer",
            active === "All"
              ? "border-berry-600 bg-berry-600 text-ivory"
              : "border-plum-100 text-plum-900 hover:border-berry-600/50"
          )}
        >
          All stories
        </button>
        {blogCategories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={active === category}
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors duration-200 cursor-pointer",
              active === category
                ? "border-berry-600 bg-berry-600 text-ivory"
                : "border-plum-100 text-plum-900 hover:border-berry-600/50"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <Stagger className="mt-10 flex flex-col divide-y divide-plum-100">
        {filtered.map((post) => (
          <StaggerItem key={post.slug} className="py-8 first:pt-0">
            <Link href={`/blog/${post.slug}`} className="group block cursor-pointer">
              <span
                className={cn(
                  "inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest",
                  categoryStyles[post.category]
                )}
              >
                {post.category}
              </span>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-plum-900/50">
                {formatDate(post.date)}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-plum-900 group-hover:text-berry-600">
                {post.title}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-plum-900/75">
                {post.excerpt}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-berry-600">
                Read more
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </StaggerItem>
        ))}

        {filtered.length === 0 && (
          <p className="py-8 text-sm text-plum-900/60">No stories in this category yet.</p>
        )}
      </Stagger>
    </div>
  );
}
