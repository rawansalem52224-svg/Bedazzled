import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Volunteer | Bedazzled Youth",
  description:
    "Sign up to volunteer with Bedazzled Youth in South Riding, Virginia. No experience needed.",
};

export default function VolunteerPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-gold-700">
          Volunteer
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-plum-900 sm:text-5xl">
          {siteContent.volunteerPage.headline}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-plum-900/75">
          {siteContent.volunteerPage.body}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-plum-900/65">
          {siteContent.volunteerPage.minorsNote}
        </p>
      </Reveal>

      <div className="mt-10 overflow-hidden rounded-2xl border border-plum-100 bg-white/60">
        <iframe
          src={`${siteContent.volunteerPage.googleFormUrl}?embedded=true`}
          title="Bedazzled Youth volunteer sign-up form"
          className="h-[1400px] w-full"
          loading="lazy"
        >
          Loading the sign-up form…
        </iframe>
      </div>

      <p className="mt-4 text-center text-sm text-plum-900/65">
        Form not loading?{" "}
      </p>
      <div className="mt-2 flex justify-center">
        <Button href={siteContent.volunteerPage.googleFormUrl} variant="secondary">
          Open the sign-up form in a new page
        </Button>
      </div>
    </div>
  );
}
