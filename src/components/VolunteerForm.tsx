"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2 } from "lucide-react";
import { submitVolunteerForm, type VolunteerFormState } from "@/app/volunteer/actions";
import { cn } from "@/lib/utils";

const initialState: VolunteerFormState = { success: false, errors: {} };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "inline-flex items-center justify-center rounded-md bg-berry-600 px-6 py-3 text-sm font-medium text-ivory transition-colors duration-200 cursor-pointer hover:bg-plum-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 disabled:cursor-not-allowed disabled:opacity-60"
      )}
    >
      {pending ? "Sending..." : "Sign up to volunteer"}
    </button>
  );
}

export function VolunteerForm() {
  const [state, formAction] = useActionState(submitVolunteerForm, initialState);
  const firstErrorRef = useRef<HTMLInputElement | HTMLSelectElement | null>(null);

  useEffect(() => {
    if (state.errors && Object.keys(state.errors).length > 0) {
      firstErrorRef.current?.focus();
    }
  }, [state]);

  if (state.success) {
    return (
      <div
        role="status"
        className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-emerald-700"
      >
        <CheckCircle2 size={24} aria-hidden="true" />
        <p className="text-sm font-medium">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-plum-900">
          Full name <span aria-hidden="true" className="text-berry-600">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          ref={state.errors.name ? (firstErrorRef as React.RefObject<HTMLInputElement>) : undefined}
          aria-invalid={!!state.errors.name}
          aria-describedby={state.errors.name ? "name-error" : undefined}
          placeholder="Your name"
          className="mt-1.5 h-11 w-full rounded-md border border-plum-100 bg-white px-3 text-sm text-plum-900 outline-none transition-colors focus:border-berry-600 focus:ring-2 focus:ring-berry-600/20"
        />
        {state.errors.name && (
          <p id="name-error" role="alert" className="mt-1.5 text-sm text-berry-600">
            {state.errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-plum-900">
          Email <span aria-hidden="true" className="text-berry-600">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          ref={
            !state.errors.name && state.errors.email
              ? (firstErrorRef as React.RefObject<HTMLInputElement>)
              : undefined
          }
          aria-invalid={!!state.errors.email}
          aria-describedby={state.errors.email ? "email-error" : undefined}
          placeholder="you@example.com"
          className="mt-1.5 h-11 w-full rounded-md border border-plum-100 bg-white px-3 text-sm text-plum-900 outline-none transition-colors focus:border-berry-600 focus:ring-2 focus:ring-berry-600/20"
        />
        {state.errors.email && (
          <p id="email-error" role="alert" className="mt-1.5 text-sm text-berry-600">
            {state.errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="interest" className="block text-sm font-medium text-plum-900">
          What are you interested in? <span aria-hidden="true" className="text-berry-600">*</span>
        </label>
        <select
          id="interest"
          name="interest"
          defaultValue=""
          ref={
            !state.errors.name && !state.errors.email && state.errors.interest
              ? (firstErrorRef as React.RefObject<HTMLSelectElement>)
              : undefined
          }
          aria-invalid={!!state.errors.interest}
          aria-describedby={state.errors.interest ? "interest-error" : undefined}
          className="mt-1.5 h-11 w-full rounded-md border border-plum-100 bg-white px-3 text-sm text-plum-900 outline-none transition-colors focus:border-berry-600 focus:ring-2 focus:ring-berry-600/20"
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="art-making">Art making</option>
          <option value="event-help">Event help</option>
          <option value="social-media">Social media and photos</option>
          <option value="outreach">Outreach to partner organizations</option>
        </select>
        {state.errors.interest && (
          <p id="interest-error" role="alert" className="mt-1.5 text-sm text-berry-600">
            {state.errors.interest}
          </p>
        )}
      </div>

      <fieldset>
        <legend className="block text-sm font-medium text-plum-900">
          Are you 18 or older? <span aria-hidden="true" className="text-berry-600">*</span>
        </legend>
        <div className="mt-2 flex gap-6">
          <label className="flex items-center gap-2 text-sm text-plum-900">
            <input type="radio" name="adult" value="yes" className="h-4 w-4 accent-berry-600" />
            Yes
          </label>
          <label className="flex items-center gap-2 text-sm text-plum-900">
            <input type="radio" name="adult" value="no" className="h-4 w-4 accent-berry-600" />
            No, I&apos;m under 18
          </label>
        </div>
        {state.errors.adult && (
          <p id="adult-error" role="alert" className="mt-1.5 text-sm text-berry-600">
            {state.errors.adult}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-plum-900">
          Anything else we should know?
        </label>
        <p id="notes-hint" className="mt-1 text-xs text-plum-900/60">
          Optional. Availability, experience, questions.
        </p>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          aria-describedby="notes-hint"
          className="mt-1.5 w-full rounded-md border border-plum-100 bg-white px-3 py-2 text-sm text-plum-900 outline-none transition-colors focus:border-berry-600 focus:ring-2 focus:ring-berry-600/20"
        />
      </div>

      <SubmitButton />
    </form>
  );
}
