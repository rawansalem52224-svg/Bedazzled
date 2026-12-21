import Link from "next/link";
import { getAllPostsForAdmin } from "@/lib/posts";
import { PostList } from "@/components/PostList";
import { primaryButtonClass } from "@/components/forms";

export default async function AdminPostsPage() {
  const posts = await getAllPostsForAdmin();

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <Link href="/dashboard/new" className={primaryButtonClass}>
          New post
        </Link>
      </div>
      {posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-plum-100 p-12 text-center">
          <p className="text-plum-900/70">No posts yet.</p>
        </div>
      ) : (
        <PostList posts={posts} showAuthor />
      )}
    </div>
  );
}
