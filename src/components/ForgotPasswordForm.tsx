"use client";

import { useActionState } from "react";
import { requestPasswordReset, type AuthState } from "@/lib/actions/auth";
import { cardClass, errorClass, inputClass, labelClass, primaryButtonClass } from "@/components/forms";

const initialState: AuthState = { status: "idle" };

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(requestPasswordReset, initialState);

  if (state.status === "check-email") {
    return (
      <div className={cardClass}>
        <p className="font-heading text-lg font-bold text-plum-900">Check your email.</p>
        <p className="mt-2 text-plum-900/75">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </div>
      {state.status === "error" && (
        <p role="alert" className={errorClass}>
          {state.message}
        </p>
      )}
      <button type="submit" disabled={isPending} className={primaryButtonClass}>
        {isPending ? "Sending…" : "Send reset link"}
      </button>
    </form>
  );
}
