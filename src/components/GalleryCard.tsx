import Link from "next/link";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import type { GalleryPiece } from "@/lib/data";

export function GalleryCard({ piece }: { piece: GalleryPiece }) {
  return (
    <div className="relative rounded-2xl">
      <GlowingEffect
        spread={60}
        glow
        disabled={false}
        proximity={80}
        inactiveZone={0.01}
        borderWidth={4}
        blur={2}
      />
      <Link
        href={`/gallery/${piece.slug}`}
        className="group relative block cursor-pointer overflow-hidden rounded-2xl border-2 border-plum-100 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      >
        <div
          className="aspect-[3/2] w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:aspect-[4/5]"
          style={{ backgroundColor: piece.color }}
          aria-hidden="true"
        />
        <div className="p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-berry-600">
            {piece.cause}
          </p>
          <h3 className="mt-1 font-heading text-xl font-bold text-plum-900">
            {piece.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-plum-900/70">
            {piece.description}
          </p>
        </div>
      </Link>
    </div>
  );
}
