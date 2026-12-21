import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { BlogCategoryFilter } from "@/components/BlogCategoryFilter";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Stories | Bedazzled Youth",
  description:
    "Stories and updates from Bedazzled Youth.",
};

// Refresh at least every 5 minutes; publishing a post also refreshes it right away.
export const revalidate = 300;

export default async function BlogPage() {
  const blogPosts = await getPublishedPosts();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <p className="text-sm font-bold uppercase tracking-widest text-berry-600">
          Stories
        </p>
        <h1 className="mt-2 font-heading text-4xl font-bold text-plum-900 sm:text-5xl">
          In our own words
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-plum-900/75">
          Updates on new pieces, the causes behind them, and what&apos;s next
          for Bedazzled Youth.
        </p>
      </Reveal>

      <div className="mt-10">
        {blogPosts.length === 0 ? (
          <p className="text-base text-plum-900/75">First story coming soon.</p>
        ) : (
          <BlogCategoryFilter posts={blogPosts} />
        )}
      </div>

      <p className="mt-16 rounded-2xl bg-peach/40 p-6 text-sm text-plum-900">
        Want to write for Bedazzled Youth?{" "}
        <Link href="/write-for-us" className="font-bold text-berry-600 underline">
          Apply to be a blog writer
        </Link>
        .
      </p>
    </div>
  );
}
