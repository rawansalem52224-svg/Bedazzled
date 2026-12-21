import Link from "next/link";
import { getAllApplications } from "@/lib/applications";
import { reviewApplication, deleteApplication } from "@/lib/actions/applications";
import { POSITIONS, POSITION_IDS, isPositionId } from "@/lib/positions";
import type { Application, ApplicationStatus } from "@/lib/types";
import { ConfirmButton } from "@/components/ConfirmButton";
import { cn } from "@/lib/utils";

const STATUSES: (ApplicationStatus | "all")[] = ["pending", "approved", "rejected", "all"];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function Detail({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-plum-900/55">{label}</p>
      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-plum-900">{value}</p>
    </div>
  );
}

function ApplicationCard({ app }: { app: Application }) {
  return (
    <div className="rounded-2xl border border-plum-100 bg-white/60 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-heading text-lg font-bold text-plum-900">{app.full_name}</p>
          <a href={`mailto:${app.email}`} className="text-sm text-berry-600 underline">
            {app.email}
          </a>
          {app.phone && <p className="text-sm text-plum-900/70">{app.phone}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <span className="rounded-full bg-sky px-3 py-1 text-sky-deep">{POSITIONS[app.position]?.label ?? app.position}</span>
          {!app.is_adult && <span className="rounded-full bg-gold-300 px-3 py-1 text-gold-700">Under 18</span>}
          <span
            className={cn(
              "rounded-full px-3 py-1",
              app.status === "pending" && "bg-plum-50 text-plum-700",
              app.status === "approved" && "bg-emerald-500/15 text-emerald-700",
              app.status === "rejected" && "bg-pink text-pink-deep"
            )}
          >
            {app.status}
          </span>
          <span className="text-plum-900/50">{formatDate(app.created_at)}</span>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Detail label="Interested in" value={app.interests} />
        <Detail label="First post idea" value={app.pitch} />
        <Detail label="Anything else" value={app.message} />
        {app.sample_link && (
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-plum-900/55">Writing sample</p>
            <a href={app.sample_link} target="_blank" rel="noreferrer noopener" className="mt-1 inline-block break-all text-sm text-berry-600 underline">
              {app.sample_link}
            </a>
          </div>
        )}
      </div>

      {!app.is_adult && app.status === "pending" && (
        <p className="mt-4 rounded-lg bg-gold-300/40 px-4 py-3 text-sm text-plum-900">
          Under 18: email a parent or guardian permission form before they start.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-plum-100 pt-5 text-sm font-bold">
        {app.status !== "approved" && (
          <form action={reviewApplication.bind(null, app.id, "approved")}>
            <button type="submit" className="cursor-pointer rounded-full bg-berry-600 px-5 py-2 text-ivory hover:bg-plum-700">
              Approve
            </button>
          </form>
        )}
        {app.status !== "rejected" && (
          <form action={reviewApplication.bind(null, app.id, "rejected")}>
            <button type="submit" className="cursor-pointer rounded-full border-2 border-plum-100 px-5 py-2 text-plum-900 hover:border-berry-600">
              Reject
            </button>
          </form>
        )}
        {app.status !== "pending" && (
          <form action={reviewApplication.bind(null, app.id, "pending")}>
            <button type="submit" className="cursor-pointer text-plum-900/70 hover:text-plum-900">
              Move back to pending
            </button>
          </form>
        )}
        <form action={deleteApplication.bind(null, app.id)} className="ml-auto">
          <ConfirmButton
            message={`Delete ${app.full_name}'s application? This can't be undone.`}
            className="cursor-pointer text-berry-600 hover:opacity-80"
          >
            Delete
          </ConfirmButton>
        </form>
      </div>
      {app.position === "blog_writer" && app.status === "pending" && (
        <p className="mt-3 text-xs text-plum-900/60">Approving gives this person a writer dashboard to draft and publish posts.</p>
      )}
    </div>
  );
}

export default async function AdminApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ position?: string; status?: string }>;
}) {
  const params = await searchParams;
  const position = params.position && isPositionId(params.position) ? params.position : "all";
  const status = STATUSES.includes(params.status as ApplicationStatus) ? (params.status as ApplicationStatus | "all") : "pending";

  const all = await getAllApplications();
  const shown = all.filter(
    (a) => (position === "all" || a.position === position) && (status === "all" || a.status === status)
  );

  const href = (p: string, s: string) => `/admin/applications?position=${p}&status=${s}`;
  const chip = (active: boolean) =>
    cn(
      "rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-colors",
      active ? "border-berry-600 bg-berry-600 text-ivory" : "border-plum-100 text-plum-900 hover:border-berry-600/50"
    );

  return (
    <div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2" aria-label="Filter by position">
          <Link href={href("all", status)} className={chip(position === "all")}>
            All positions ({all.filter((a) => status === "all" || a.status === status).length})
          </Link>
          {POSITION_IDS.map((id) => (
            <Link key={id} href={href(id, status)} className={chip(position === id)}>
              {POSITIONS[id].plural} ({all.filter((a) => a.position === id && (status === "all" || a.status === status)).length})
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filter by status">
          {STATUSES.map((s) => (
            <Link key={s} href={href(position, s)} className={chip(status === s)}>
              {s === "all" ? "Any status" : s[0].toUpperCase() + s.slice(1)}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5">
        {shown.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-plum-100 p-12 text-center">
            <p className="text-plum-900/70">No applications here.</p>
          </div>
        ) : (
          shown.map((app) => <ApplicationCard key={app.id} app={app} />)
        )}
      </div>
    </div>
  );
}
