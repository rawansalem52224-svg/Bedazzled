"use client";

import { useActionState } from "react";
import { signIn, signUp, type AuthState } from "@/lib/actions/auth";
import { cardClass, errorClass, inputClass, labelClass, primaryButtonClass } from "@/components/forms";

const initialState: AuthState = { status: "idle" };

export function AuthForm({ mode, next }: { mode: "login" | "signup"; next?: string }) {
  const action = mode === "login" ? signIn : signUp;
  const [state, formAction, isPending] = useActionState(action, initialState);

  if (state.status === "check-email") {
    return (
      <div className={cardClass}>
        <p className="font-heading text-lg font-bold text-plum-900">Almost there.</p>
        <p className="mt-2 text-plum-900/75">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="next" value={next ?? "/"} />
      {mode === "signup" && (
        <div>
          <label htmlFor="full_name" className={labelClass}>
            Full name
          </label>
          <input id="full_name" name="full_name" required autoComplete="name" className={inputClass} />
        </div>
      )}

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </div>

      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          className={inputClass}
        />
      </div>

      {state.status === "error" && (
        <p role="alert" className={errorClass}>
          {state.message}
        </p>
      )}

      <button type="submit" disabled={isPending} className={primaryButtonClass}>
        {isPending ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
      </button>
    </form>
  );
}
