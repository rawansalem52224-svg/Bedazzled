import Link from "next/link";
import type { Metadata } from "next";
import { getCurrentProfile, getCurrentUser } from "@/lib/profile";
import { getMyApplication } from "@/lib/applications";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Reveal } from "@/components/Reveal";
import { cardClass, primaryButtonClass, secondaryButtonClass } from "@/components/forms";

export const metadata: Metadata = {
  title: "Write for us | Bedazzled Youth",
  description: "Apply to write for the Bedazzled Youth Stories page.",
};

const EXPECTATIONS = [
  "You care about humanitarian and civil rights causes and want to help more people understand them.",
  "You check your facts and link to where they came from.",
  "You write in your own voice, for students and neighbors, not for experts.",
];

export default async function WriteForUsPage() {
  const [user, profile, application] = await Promise.all([
    getCurrentUser(),
    getCurrentProfile(),
    getMyApplication("blog_writer"),
  ]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-gold-700">Stories</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-plum-900 sm:text-5xl">Write for us</h1>
        <p className="mt-4 text-lg leading-relaxed text-plum-900/75">
          Our Stories page shares the causes behind the art, the events we run, and what we&apos;re
          learning along the way. If you want to write about an issue you care about, apply below.
        </p>
      </Reveal>

      <div className={`mt-10 ${cardClass}`}>
        <h2 className="font-heading text-lg font-bold text-plum-900">What we look for</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {EXPECTATIONS.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-plum-900/75">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-berry-600" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12">
        {!isSupabaseConfigured ? (
          <div className={`${cardClass} text-center`}>
            <p className="text-plum-900/75">Writer applications open soon. Check back shortly!</p>
          </div>
        ) : !user ? (
          <div className={`${cardClass} text-center`}>
            <p className="text-plum-900">
              Create a free account first. If you&apos;re approved, you&apos;ll use it to write and publish your posts.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/signup?next=/write-for-us" className={primaryButtonClass}>
                Create an account
              </Link>
              <Link href="/login?next=/write-for-us" className={secondaryButtonClass}>
                Sign in
              </Link>
            </div>
          </div>
        ) : profile?.role === "writer" || profile?.role === "admin" ? (
          <div className={`${cardClass} text-center`}>
            <p className="text-plum-900">You already have publishing access.</p>
            <Link href="/dashboard" className="mt-4 inline-block text-sm font-medium text-berry-600 underline">
              Go to your dashboard
            </Link>
          </div>
        ) : application && application.status !== "rejected" ? (
          <div className={cardClass}>
            <p className="font-heading text-lg font-bold text-plum-900">Application received</p>
            <p className="mt-2 text-plum-900/75">
              We read every application and will reply by email. Once you&apos;re approved, a Dashboard
              link appears at the top of the site when you sign in.
            </p>
          </div>
        ) : (
          <>
            {application?.status === "rejected" && (
              <p className="mb-6 text-sm text-plum-900/70">
                Your last application wasn&apos;t approved, but you&apos;re welcome to apply again.
              </p>
            )}
            <ApplicationForm
              position="blog_writer"
              defaultName={profile?.full_name ?? ""}
              accountEmail={user.email ?? ""}
            />
          </>
        )}
      </div>
    </div>
  );
}
