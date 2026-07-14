import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { BlogCategoryFilter } from "@/components/BlogCategoryFilter";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Stories | Bedazzled",
  description:
    "Impact stories, volunteer spotlights, and updates from Bedazzled.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <p className="text-sm font-bold uppercase tracking-widest text-berry-600">
          Stories
        </p>
        <h1 className="mt-2 font-heading text-4xl font-bold text-plum-900 sm:text-5xl">
          Impact, in our own words
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-plum-900/75">
          Updates on our grants, our volunteers, and the causes we work
          alongside.
        </p>
      </Reveal>

      <div className="mt-10">
        <BlogCategoryFilter posts={blogPosts} />
      </div>
    </div>
  );
}
