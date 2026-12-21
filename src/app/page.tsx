import { ArrowRight, HeartHandshake, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/Button";
import { CountUp } from "@/components/CountUp";
import { GalleryCard } from "@/components/GalleryCard";
import { InstagramTeaser } from "@/components/InstagramTeaser";
import { LatestUpdates } from "@/components/LatestUpdates";
import { ScallopDivider } from "@/components/ScallopDivider";
import { Testimonials } from "@/components/Testimonials";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { galleryPieces, getUpcomingEvents } from "@/lib/data";
import { siteContent } from "@/lib/content";
import { getPublishedPosts } from "@/lib/posts";

export const revalidate = 300;

const iconMap = { sparkles: Sparkles, heartHandshake: HeartHandshake, users: Users };
const pillarColors = [
  { bg: "bg-peach", fg: "text-berry-600", ring: "hover:border-berry-600/40" },
  { bg: "bg-pink", fg: "text-pink-deep", ring: "hover:border-pink-deep/40" },
  { bg: "bg-sky", fg: "text-sky-deep", ring: "hover:border-sky-deep/40" },
];

export default async function Home() {
  const upcomingEvent = getUpcomingEvents()[0];
  const posts = await getPublishedPosts();

  return (
    <>
      <section className="relative overflow-hidden bg-pink/30">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-widest text-berry-600">
              {siteContent.hero.eyebrow}
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-plum-900 sm:text-5xl lg:text-6xl">
              {siteContent.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-plum-900/75">
              {siteContent.hero.body}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/volunteer">
                Get involved
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button href="/about" variant="secondary">
                About us
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative mx-auto aspect-square w-full max-w-md rounded-[2.5rem] bg-peach p-2">
              <div className="flex h-full w-full items-center justify-center rounded-[2rem] bg-ivory">
                <Sparkles
                  size={72}
                  strokeWidth={1.5}
                  className="text-berry-600"
                  aria-hidden="true"
                />
              </div>
            </div>
          </Reveal>
        </div>
        <ScallopDivider color="var(--color-ivory)" />
      </section>

      <section className="bg-sky-deep">
        <Stagger className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
          {siteContent.stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <p className="font-heading text-4xl font-bold text-gold-300 tabular-nums">
                <CountUp value={stat.value} />
              </p>
              <p className="mt-2 text-sm text-ivory/80">{stat.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <LatestUpdates posts={posts} />

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal className="max-w-2xl text-center sm:mx-auto">
          <p className="text-sm font-bold uppercase tracking-widest text-berry-600">
            Our approach
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-plum-900 sm:text-4xl">
            Art with a purpose
          </h2>
        </Reveal>

        <Stagger className="mt-10 grid gap-8 sm:grid-cols-3">
          {siteContent.pillars.map((pillar, i) => {
            const Icon = iconMap[pillar.icon as keyof typeof iconMap];
            const colors = pillarColors[i % pillarColors.length];
            return (
              <StaggerItem key={pillar.title}>
                <div
                  className={`group rounded-2xl border-2 border-plum-100 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${colors.ring}`}
                >
                  <div
                    className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6 ${colors.bg}`}
                  >
                    <Icon
                      size={28}
                      strokeWidth={1.75}
                      className={colors.fg}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-plum-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-plum-900/70">
                    {pillar.body}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {galleryPieces.length > 0 && (
      <section className="relative bg-sky/40 py-20">
        <ScallopDivider color="var(--color-sky)" flip />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-sky-deep">
                Featured work
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-plum-900 sm:text-4xl">
                From the gallery
              </h2>
            </div>
            <Button href="/gallery" variant="ghost">
              See all pieces
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </Reveal>

          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPieces.slice(0, 3).map((piece) => (
              <StaggerItem key={piece.slug}>
                <GalleryCard piece={piece} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <ScallopDivider color="var(--color-ivory)" />
      </section>
      )}

      <Testimonials />

      {upcomingEvent && (
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-pink-deep p-10 text-ivory sm:p-14">
          <Sparkles
            size={22}
            className="absolute right-8 top-8 animate-pulse text-gold-300/40"
            style={{ animationDuration: "3s" }}
            aria-hidden="true"
          />
          <Sparkles
            size={14}
            className="absolute bottom-10 right-24 animate-pulse text-ivory/30"
            style={{ animationDuration: "2.4s", animationDelay: "0.6s" }}
            aria-hidden="true"
          />
          <p className="text-sm font-bold uppercase tracking-widest text-gold-300">
            Save the date
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
            {upcomingEvent.title}
          </h2>
          <p className="mt-3 max-w-xl text-ivory/90">{upcomingEvent.description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/events" variant="secondary" className="border-gold-300 text-ivory hover:bg-ivory/10">
              View all events
            </Button>
            <Button href="/volunteer" variant="ghost" className="text-ivory decoration-gold-300 hover:text-gold-300">
              Volunteer with us
            </Button>
          </div>
        </Reveal>
      </section>
      )}

      <InstagramTeaser />
    </>
  );
}
