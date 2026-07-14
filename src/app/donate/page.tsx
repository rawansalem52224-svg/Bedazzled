import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DonateForm } from "@/components/DonateForm";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Donate | Bedazzled",
  description:
    "Support humanitarian and civil rights causes by donating to Bedazzled.",
};

export default function DonatePage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="text-center">
        <HeartHandshake
          size={32}
          strokeWidth={1.5}
          className="mx-auto text-berry-600"
          aria-hidden="true"
        />
        <h1 className="mt-4 font-heading text-3xl font-semibold text-plum-900 sm:text-4xl">
          {siteContent.donatePage.headline}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-plum-900/75">
          {siteContent.donatePage.body}
        </p>
      </Reveal>

      <div className="mt-10 rounded-2xl border border-plum-100 bg-white/60 p-6 sm:p-8">
        <DonateForm />
      </div>

      <p className="mt-6 text-center text-xs text-plum-900/50">
        {siteContent.donatePage.legalNote}
      </p>
    </div>
  );
}
