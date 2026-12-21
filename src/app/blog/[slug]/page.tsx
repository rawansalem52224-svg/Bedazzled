import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

async function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Bedazzled Youth`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-plum-900/70 hover:text-berry-600 cursor-pointer"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to stories
      </Link>

      <Reveal className="mt-6">
        <p className="text-xs font-medium uppercase tracking-widest text-gold-700">
          {post.category} · {formatDate(post.date)}
        </p>
        <h1 className="mt-2 font-heading text-3xl font-semibold text-plum-900 sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-6 flex flex-col gap-4">
          {post.content.map((paragraph, i) => (
            <p key={i} className="text-base leading-relaxed text-plum-900/80">
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>
    </article>
  );
}
