"use client";

import { Star } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { siteContent } from "@/lib/content";

const avatarColors = [
  { bg: "bg-peach", fg: "text-berry-600" },
  { bg: "bg-pink", fg: "text-pink-deep" },
  { bg: "bg-sky", fg: "text-sky-deep" },
];

function StarRating() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="flex gap-0.5"
      aria-label="5 out of 5 stars"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
      }}
    >
      {Array.from({ length: 5 }).map((_, star) => (
        <motion.span
          key={star}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: shouldReduceMotion
                ? { duration: 0.01 }
                : { type: "spring", stiffness: 500, damping: 15 },
            },
          }}
        >
          <Star size={16} className="fill-gold-500 text-gold-500" aria-hidden="true" />
        </motion.span>
      ))}
    </motion.div>
  );
}

export function Testimonials() {
  if (siteContent.testimonials.length === 0) return null;

  return (
    <section className="bg-blush/50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-berry-600">
            From our community
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-plum-900 sm:text-4xl">
            Voices behind the work
          </h2>
        </Reveal>

        <Stagger className="mt-10 grid gap-6 sm:grid-cols-3">
          {siteContent.testimonials.map((t, i) => {
            const colors = avatarColors[i % avatarColors.length];
            return (
              <StaggerItem key={t.name} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border-2 border-plum-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <StarRating />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-plum-900/80">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${colors.bg} ${colors.fg}`}
                      aria-hidden="true"
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-plum-900">{t.name}</p>
                      <p className="text-xs text-plum-900/60">{t.role}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
