import Link from "next/link";
import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = { title: "Create an account | Bedazzled Youth" };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const loginHref = next ? `/login?next=${encodeURIComponent(next)}` : "/login";

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:py-20">
      <h1 className="font-heading text-3xl font-bold text-plum-900">Create an account</h1>
      <p className="mt-2 text-sm text-plum-900/70">
        Already have one?{" "}
        <Link href={loginHref} className="font-medium text-berry-600 underline">
          Sign in
        </Link>
        .
      </p>
      <div className="mt-8">
        <AuthForm mode="signup" next={next} />
      </div>
    </div>
  );
}
