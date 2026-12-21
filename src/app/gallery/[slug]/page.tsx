import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { galleryPieces } from "@/lib/data";

export function generateStaticParams() {
  return galleryPieces.map((piece) => ({ slug: piece.slug }));
}

async function getPiece(slug: string) {
  return galleryPieces.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const piece = await getPiece(slug);
  if (!piece) return {};
  return {
    title: `${piece.title} | Bedazzled Youth`,
    description: piece.description,
  };
}

export default async function GalleryPiecePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const piece = await getPiece(slug);

  if (!piece) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <Link
        href="/gallery"
        className="inline-flex items-center gap-2 text-sm font-medium text-plum-900/70 hover:text-berry-600 cursor-pointer"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to gallery
      </Link>

      <Reveal className="mt-6 grid gap-10 sm:grid-cols-2 sm:items-center">
        <div
          className="aspect-[4/5] w-full rounded-xl"
          style={{ backgroundColor: piece.color }}
          aria-hidden="true"
        />
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-gold-700">
            {piece.cause}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold text-plum-900 sm:text-4xl">
            {piece.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-plum-900/75">
            {piece.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/volunteer">Get involved</Button>
            <Button href="/gallery" variant="secondary">
              View more pieces
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
