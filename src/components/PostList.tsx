import Link from "next/link";
import { setPostStatus, deletePost } from "@/lib/actions/posts";
import type { Post } from "@/lib/types";
import { ConfirmButton } from "@/components/ConfirmButton";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function PostList({ posts, showAuthor }: { posts: Post[]; showAuthor?: boolean }) {
  return (
    <div className="flex flex-col divide-y divide-plum-100 rounded-2xl border border-plum-100 bg-white/60">
      {posts.map((post) => (
        <div key={post.id} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-peach px-3 py-1 text-xs font-bold text-berry-600">{post.category}</span>
              <span
                className={`text-xs font-bold uppercase tracking-widest ${
                  post.status === "published" ? "text-emerald-700" : "text-plum-900/50"
                }`}
              >
                {post.status}
              </span>
            </div>
            <p className="mt-2 font-heading text-lg font-bold text-plum-900">{post.title}</p>
            <p className="mt-1 text-xs text-plum-900/60">
              {showAuthor ? `${post.author_name} · ` : ""}updated {formatDate(post.updated_at)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
            <Link href={`/dashboard/${post.id}/edit`} className="text-plum-900 hover:text-berry-600">
              Edit
            </Link>
            {post.status === "published" && (
              <Link href={`/blog/${post.slug}`} className="text-plum-900 hover:text-berry-600">
                View
              </Link>
            )}
            <form action={setPostStatus.bind(null, post.id, post.status === "published" ? "draft" : "published")}>
              <button type="submit" className="cursor-pointer text-plum-900 hover:text-berry-600">
                {post.status === "published" ? "Unpublish" : "Publish"}
              </button>
            </form>
            <form action={deletePost.bind(null, post.id)}>
              <ConfirmButton message={`Delete "${post.title}"? This can't be undone.`} className="cursor-pointer text-berry-600 hover:opacity-80">
                Delete
              </ConfirmButton>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
