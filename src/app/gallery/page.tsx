import type { Metadata } from "next";
import { GalleryCard } from "@/components/GalleryCard";
import { GalleryScrollShowcase } from "@/components/GalleryScrollShowcase";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { galleryPieces } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery | Bedazzled",
  description:
    "A showcase of handcrafted rhinestone art donations, each supporting a partner humanitarian or civil rights organization.",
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
            Every piece here is bedazzled by hand and auctioned or sold to
            directly fund partner organizations working on humanitarian and
            civil rights issues.
          </p>
        </Reveal>
      </div>

      <GalleryScrollShowcase />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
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
