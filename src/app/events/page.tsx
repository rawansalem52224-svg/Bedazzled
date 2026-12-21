import type { Metadata } from "next";
import { Calendar, MapPin } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { getUpcomingEvents } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Events | Bedazzled Youth",
  description:
    "Upcoming workshops, art showings, and awareness events from Bedazzled Youth in South Riding, Virginia.",
};

const categoryStyles: Record<string, string> = {
  Fundraiser: "bg-gold-300/40 text-gold-700",
  Workshop: "bg-sky/50 text-sky-deep",
  Advocacy: "bg-berry-400/20 text-berry-600",
  "Art showing": "bg-pink/50 text-pink-deep",
};

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function EventsPage() {
  const events = getUpcomingEvents();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-widest text-gold-700">
          Get involved
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-plum-900 sm:text-5xl">
          Upcoming events
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-plum-900/75">
          Workshops, art showings, and awareness events in South Riding and
          beyond.
        </p>
      </Reveal>

      {events.length === 0 && (
        <Reveal className="mt-12 rounded-xl border border-plum-100 bg-white/60 p-6">
          <h2 className="font-heading text-xl font-semibold text-plum-900">
            Nothing on the calendar yet
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-plum-900/75">
            We&apos;re planning workshops, art showings and awareness events in
            South Riding. Follow us on Instagram to hear first, or{" "}
            <a href="/volunteer" className="font-medium text-berry-600 underline">
              sign up to volunteer
            </a>
            .
          </p>
        </Reveal>
      )}

      <Stagger className="mt-12 flex flex-col gap-5">
        {events.map((event) => (
          <StaggerItem key={event.slug}>
            <article className="rounded-xl border border-plum-100 bg-white/60 p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium",
                    categoryStyles[event.category]
                  )}
                >
                  {event.category}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-plum-900/60">
                  <Calendar size={14} aria-hidden="true" />
                  {formatDate(event.date)}
                </span>
              </div>
              <h2 className="mt-3 font-heading text-xl font-semibold text-plum-900">
                {event.title}
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-plum-900/60">
                <MapPin size={14} aria-hidden="true" />
                {event.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-plum-900/75">
                {event.description}
              </p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
