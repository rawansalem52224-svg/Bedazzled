import { AtSign, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteContent } from "@/lib/content";

const tiles = ["#e8583f", "#d6537e", "#3e6fa8", "#f5c451"];

export function InstagramTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-berry-600">
              Follow along
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-plum-900 sm:text-4xl">
              See the newest pieces first
            </h2>
          </div>
          <a
            href={siteContent.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-berry-600 hover:text-plum-700 cursor-pointer"
          >
            <AtSign size={18} aria-hidden="true" />
            {siteContent.contact.instagramHandle}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((tile, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <a
              href={siteContent.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block aspect-square overflow-hidden rounded-lg cursor-pointer"
              aria-label="View our latest posts on Instagram"
              style={{ backgroundColor: tile }}
            >
              <div className="flex h-full w-full items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <AtSign size={28} className="text-ivory" aria-hidden="true" />
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
