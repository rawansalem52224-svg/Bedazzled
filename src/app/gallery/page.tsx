import type { Metadata } from "next";
import { GalleryCard } from "@/components/GalleryCard";
import { GalleryScrollShowcase } from "@/components/GalleryScrollShowcase";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { galleryPieces } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery | Bedazzled Youth",
  description:
    "Handcrafted, rhinestone-embellished political art raising awareness of humanitarian and civil rights causes.",
};

export default function GalleryPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-gold-700">
            The gallery
          </p>
          <h1 className="mt-2 font-heading text-4xl font-semibold text-plum-900 sm:text-5xl">
            Art with a cause
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-plum-900/75">
            Every piece is political art, bedazzled by hand. Each one is about
            a cause worth paying attention to.
          </p>
        </Reveal>
      </div>

      {galleryPieces.length > 0 && <GalleryScrollShowcase />}

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20">
        {galleryPieces.length === 0 && (
          <p className="max-w-2xl text-base leading-relaxed text-plum-900/75">
            New photos of the work are on the way. In the meantime, see the
            latest pieces on Instagram.
          </p>
        )}
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryPieces.map((piece) => (
            <StaggerItem key={piece.slug}>
              <GalleryCard piece={piece} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </>
  );
}
