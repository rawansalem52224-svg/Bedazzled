import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser, getCurrentProfile } from "@/lib/profile";
import { DashboardNav } from "@/components/DashboardNav";

export const metadata: Metadata = { title: "Admin | Bedazzled Youth", robots: { index: false } };

const TABS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/posts", label: "All posts" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/admin");

  const profile = await getCurrentProfile();
  if (!profile || profile.role !== "admin") redirect("/");

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-widest text-berry-600">Admin</p>
      <h1 className="mt-1 font-heading text-3xl font-bold text-plum-900">Bedazzled Youth dashboard</h1>
      <DashboardNav tabs={TABS} />
      <div className="mt-8">{children}</div>
    </div>
  );
}
