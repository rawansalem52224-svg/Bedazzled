"use client";
import Image from "next/image";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function GalleryScrollShowcase() {
  return (
    <ContainerScroll
      titleComponent={
        <>
          <p className="text-sm font-bold uppercase tracking-widest text-berry-600">
            Featured piece
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-plum-900 sm:text-4xl">
            Voices Unbound
          </h2>
          <p className="mt-3 text-base leading-relaxed text-plum-900/75">
            A rhinestone-bedazzled denim jacket honoring the marchers of the
            civil rights movement.
          </p>
        </>
      }
    >
      <Image
        src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=2560&auto=format&fit=crop"
        alt="Denim jacket displayed on a clothing rack, representing the Voices Unbound piece"
        height={720}
        width={1400}
        className="mx-auto rounded-2xl object-cover h-full object-center"
        draggable={false}
      />
    </ContainerScroll>
  );
}
