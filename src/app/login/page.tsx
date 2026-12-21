import Link from "next/link";
import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = { title: "Sign in | Bedazzled Youth" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const signupHref = next ? `/signup?next=${encodeURIComponent(next)}` : "/signup";

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:py-20">
      <h1 className="font-heading text-3xl font-bold text-plum-900">Sign in</h1>
      <p className="mt-2 text-sm text-plum-900/70">
        New here?{" "}
        <Link href={signupHref} className="font-medium text-berry-600 underline">
          Create an account
        </Link>
        .
      </p>
      <div className="mt-8">
        <AuthForm mode="login" next={next} />
      </div>
      <p className="mt-6 text-sm">
        <Link href="/forgot-password" className="font-medium text-berry-600 underline">
          Forgot your password?
        </Link>
      </p>
    </div>
  );
}
