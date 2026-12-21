"use client";

import { useActionState, useState, type FormEvent } from "react";
import { updatePassword, type AuthState } from "@/lib/actions/auth";
import { errorClass, inputClass, labelClass, primaryButtonClass } from "@/components/forms";

const initialState: AuthState = { status: "idle" };

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(updatePassword, initialState);
  const [mismatch, setMismatch] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;
    const confirm = (form.elements.namedItem("confirm") as HTMLInputElement).value;
    if (password !== confirm) {
      e.preventDefault();
      setMismatch(true);
    } else {
      setMismatch(false);
    }
  }

  return (
    <form action={formAction} onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="password" className={labelClass}>
          New password
        </label>
        <input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
      </div>
      <div>
        <label htmlFor="confirm" className={labelClass}>
          Confirm new password
        </label>
        <input id="confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
      </div>
      {mismatch && <p role="alert" className={errorClass}>Passwords don&rsquo;t match.</p>}
      {state.status === "error" && (
        <p role="alert" className={errorClass}>
          {state.message}
        </p>
      )}
      <button type="submit" disabled={isPending} className={primaryButtonClass}>
        {isPending ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
