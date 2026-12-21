import Link from "next/link";
import { getAllApplications } from "@/lib/applications";
import { getAllPostsForAdmin } from "@/lib/posts";
import { POSITIONS, POSITION_IDS } from "@/lib/positions";
import { primaryButtonClass } from "@/components/forms";

export default async function AdminOverviewPage() {
  const [applications, posts] = await Promise.all([getAllApplications(), getAllPostsForAdmin()]);
  const pending = applications.filter((a) => a.status === "pending");

  const stats = [
    ...POSITION_IDS.map((id) => ({
      label: `Pending ${POSITIONS[id].label.toLowerCase()} applications`,
      value: pending.filter((a) => a.position === id).length,
      href: `/admin/applications?position=${id}`,
    })),
    { label: "Published posts", value: posts.filter((p) => p.status === "published").length, href: "/admin/posts" },
    { label: "Drafts", value: posts.filter((p) => p.status === "draft").length, href: "/admin/posts" },
  ];

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-2xl border border-plum-100 bg-white/60 p-6 transition-colors hover:border-berry-600/40"
          >
            <p className="font-heading text-4xl font-bold text-plum-900">{s.value}</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-widest text-plum-900/60">{s.label}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10">
        <Link href="/dashboard/new" className={primaryButtonClass}>
          Write a new post
        </Link>
      </div>
    </div>
  );
}
