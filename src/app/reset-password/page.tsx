import Link from "next/link";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/profile";
import { ResetPasswordForm } from "@/components/ResetPasswordForm";
import { cardClass } from "@/components/forms";

export const metadata: Metadata = { title: "Set a new password | Bedazzled Youth" };

export default async function ResetPasswordPage() {
  const user = await getCurrentUser();

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:py-20">
      <h1 className="font-heading text-3xl font-bold text-plum-900">Set a new password</h1>
      {!user ? (
        <div className={`mt-8 ${cardClass}`}>
          <p className="text-plum-900">This link is invalid or has expired.</p>
          <Link href="/forgot-password" className="mt-3 inline-block text-sm font-medium text-berry-600 underline">
            Request a new reset link
          </Link>
        </div>
      ) : (
        <div className="mt-8">
          <ResetPasswordForm />
        </div>
      )}
    </div>
  );
}
