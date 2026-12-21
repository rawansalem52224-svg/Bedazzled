import Link from "next/link";
import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/ForgotPasswordForm";

export const metadata: Metadata = { title: "Reset your password | Bedazzled Youth" };

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:py-20">
      <h1 className="font-heading text-3xl font-bold text-plum-900">Forgot your password?</h1>
      <p className="mt-2 text-sm text-plum-900/70">
        Enter your email and we&rsquo;ll send you a link to set a new one.
      </p>
      <div className="mt-8">
        <ForgotPasswordForm />
      </div>
      <p className="mt-6 text-sm">
        <Link href="/login" className="font-medium text-berry-600 underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
