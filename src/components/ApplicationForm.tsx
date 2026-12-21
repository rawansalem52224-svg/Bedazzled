"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitApplication, type ApplicationState } from "@/lib/actions/applications";
import { VOLUNTEER_INTERESTS, type PositionId } from "@/lib/positions";
import {
  errorClass,
  hintClass,
  inputClass,
  labelClass,
  primaryButtonClass,
  textareaClass,
} from "@/components/forms";

const initialState: ApplicationState = { status: "idle" };

export function ApplicationForm({
  position,
  defaultName = "",
  accountEmail,
}: {
  position: PositionId;
  defaultName?: string;
  /** When signed in, the application uses the account's email. */
  accountEmail?: string;
}) {
  const [state, formAction, isPending] = useActionState(submitApplication, initialState);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-emerald-700"
      >
        <CheckCircle2 size={24} aria-hidden="true" className="mt-0.5 flex-none" />
        <p className="text-sm font-medium">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <input type="hidden" name="position" value={position} />

      <div>
        <label htmlFor="full_name" className={labelClass}>
          Full name <span aria-hidden="true" className="text-berry-600">*</span>
        </label>
        <input id="full_name" name="full_name" required autoComplete="name" defaultValue={defaultName} className={inputClass} />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email <span aria-hidden="true" className="text-berry-600">*</span>
        </label>
        {accountEmail ? (
          <input id="email" disabled value={accountEmail} className={`${inputClass} bg-plum-50 text-plum-900/60`} />
        ) : (
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        )}
      </div>

      {position === "volunteer" && (
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number
          </label>
          <p className={hintClass}>Optional.</p>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </div>
      )}

      <fieldset>
        <legend className={labelClass}>
          Are you 18 or older? <span aria-hidden="true" className="text-berry-600">*</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm text-plum-900">
            <input type="radio" name="adult" value="yes" required className="h-4 w-4 accent-berry-600" />
            Yes
          </label>
          <label className="flex items-center gap-2 text-sm text-plum-900">
            <input type="radio" name="adult" value="no" className="h-4 w-4 accent-berry-600" />
            No, I&apos;m under 18
          </label>
        </div>
      </fieldset>

      {position === "volunteer" && (
        <fieldset>
          <legend className={labelClass}>What would you like to help with?</legend>
          <p className={hintClass}>Pick any that fit.</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {VOLUNTEER_INTERESTS.map((interest) => (
              <label key={interest} className="flex items-center gap-2 text-sm text-plum-900">
                <input type="checkbox" name="interests" value={interest} className="h-4 w-4 accent-berry-600" />
                {interest}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {position === "blog_writer" && (
        <>
          <div>
            <label htmlFor="pitch" className={labelClass}>
              What would your first post be about? <span aria-hidden="true" className="text-berry-600">*</span>
            </label>
            <p className={hintClass}>A cause, an artwork, an event, or an issue you care about, and why.</p>
            <textarea id="pitch" name="pitch" required rows={4} className={textareaClass} />
          </div>
          <div>
            <label htmlFor="sample_link" className={labelClass}>
              Link to something you&apos;ve written
            </label>
            <p className={hintClass}>Optional. A Google Doc, school paper, or blog post.</p>
            <input id="sample_link" name="sample_link" type="url" placeholder="https://" className={inputClass} />
          </div>
        </>
      )}

      <div>
        <label htmlFor="message" className={labelClass}>
          Anything else we should know?
        </label>
        <p className={hintClass}>Optional. Availability, experience, questions.</p>
        <textarea id="message" name="message" rows={3} className={textareaClass} />
      </div>

      {state.status === "error" && (
        <p role="alert" className={errorClass}>
          {state.message}
        </p>
      )}

      <button type="submit" disabled={isPending} className={`${primaryButtonClass} self-start`}>
        {isPending ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}
