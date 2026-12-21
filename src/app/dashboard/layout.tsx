import { redirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getCurrentUser, getCurrentProfile } from "@/lib/profile";

export const metadata: Metadata = { title: "Dashboard | Bedazzled Youth", robots: { index: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard");

  const profile = await getCurrentProfile();
  if (!profile || (profile.role !== "writer" && profile.role !== "admin")) redirect("/write-for-us");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-berry-600">Writer dashboard</p>
          <p className="mt-1 font-heading text-2xl font-bold text-plum-900">{profile.full_name || user.email}</p>
        </div>
        {profile.role === "admin" && (
          <Link href="/admin" className="text-sm font-bold text-berry-600 underline">
            Admin dashboard
          </Link>
        )}
      </div>
      {children}
    </div>
  );
}
