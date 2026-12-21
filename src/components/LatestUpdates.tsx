import { Gem, Megaphone, Sparkles, TrendingUp, Users } from "lucide-react";
import DisplayCards from "@/components/ui/display-cards";
import { Reveal } from "@/components/Reveal";
import type { BlogCategory, BlogPost } from "@/lib/data";

const categoryIcon: Record<BlogCategory, React.ReactNode> = {
  "Our Story": <Sparkles className="size-4 text-berry-600" />,
  Impact: <TrendingUp className="size-4 text-sky-deep" />,
  Community: <Users className="size-4 text-pink-deep" />,
  Advocacy: <Megaphone className="size-4 text-plum-700" />,
  "Behind the Art": <Gem className="size-4 text-gold-700" />,
};

const categoryColor: Record<BlogCategory, string> = {
  "Our Story": "text-berry-600",
  Impact: "text-sky-deep",
  Community: "text-pink-deep",
  Advocacy: "text-plum-700",
  "Behind the Art": "text-gold-700",
};

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function LatestUpdates({ posts }: { posts: BlogPost[] }) {
  const latest = [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const cards = latest.map((post, i) => ({
    icon: categoryIcon[post.category],
    title: post.category,
    description: post.title,
    date: formatDate(post.date),
    titleClassName: categoryColor[post.category],
    href: `/blog/${post.slug}`,
    className:
      i === 0
        ? "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-plum-100 before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-ivory/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0"
        : i === 1
          ? "[grid-area:stack] translate-x-6 translate-y-10 sm:translate-x-16 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-plum-100 before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-ivory/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0"
          : "[grid-area:stack] translate-x-10 translate-y-20 sm:translate-x-32 hover:translate-y-10",
  }));

  if (latest.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal className="text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-berry-600">
          Latest updates
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-plum-900 sm:text-4xl">
          What&apos;s new at Bedazzled Youth
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-14 flex min-h-[260px] w-full items-center justify-center sm:mt-16">
        <DisplayCards cards={cards} />
      </Reveal>
    </section>
  );
}
