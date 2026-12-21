import Link from "next/link";
import { getCurrentProfile } from "@/lib/profile";
import { getPostsByAuthor } from "@/lib/posts";
import { PostList } from "@/components/PostList";
import { primaryButtonClass } from "@/components/forms";

export default async function DashboardPage() {
  const profile = await getCurrentProfile();
  const posts = profile ? await getPostsByAuthor(profile.id) : [];

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-xl font-bold text-plum-900">Your posts</h1>
        <Link href="/dashboard/new" className={primaryButtonClass}>
          New post
        </Link>
      </div>
      <div className="mt-8">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-plum-100 p-12 text-center">
            <p className="text-plum-900/70">You haven&rsquo;t written anything yet.</p>
            <Link href="/dashboard/new" className="mt-3 inline-block text-sm font-bold text-berry-600 underline">
              Start your first draft
            </Link>
          </div>
        ) : (
          <PostList posts={posts} />
        )}
      </div>
    </div>
  );
}
