import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About | Bedazzled Youth",
  description:
    "Who we are: a youth-led project in South Riding, Virginia, making political art to raise awareness of humanitarian and civil rights causes.",
};

export default function AboutPage() {
  const { headline, paragraphs } = siteContent.aboutPage;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-gold-700">
          About
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-plum-900 sm:text-5xl">
          {headline}
        </h1>
        <div className="mt-6 flex flex-col gap-4">
          {paragraphs.map((paragraph, i) => (
            <p key={i} className="text-lg leading-relaxed text-plum-900/80">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/volunteer">Get involved</Button>
          <Button href="/gallery" variant="secondary">
            See the art
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
