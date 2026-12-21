import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostById } from "@/lib/posts";
import { getCurrentProfile } from "@/lib/profile";
import { updatePost, setPostStatus, deletePost } from "@/lib/actions/posts";
import { PostForm } from "@/components/PostForm";
import { ConfirmButton } from "@/components/ConfirmButton";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const [{ id }, { saved }] = await Promise.all([params, searchParams]);
  const [profile, post] = await Promise.all([getCurrentProfile(), getPostById(id)]);

  if (!post || !profile) notFound();
  if (post.author_id !== profile.id && profile.role !== "admin") notFound();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-xl font-bold text-plum-900">Edit post</h1>
          <p className="mt-1 text-sm text-plum-900/70">
            Status: <span className="font-bold">{post.status}</span>
            {post.status === "published" && (
              <>
                {" · "}
                <Link href={`/blog/${post.slug}`} className="text-berry-600 underline">
                  View on site
                </Link>
              </>
            )}
          </p>
          <p className="mt-1 text-xs text-plum-900/55">Save your changes before you publish.</p>
        </div>
        <div className="flex items-center gap-4 text-sm font-bold">
          <form action={setPostStatus.bind(null, post.id, post.status === "published" ? "draft" : "published")}>
            <button type="submit" className="cursor-pointer rounded-full bg-plum-900 px-5 py-2 text-ivory hover:bg-plum-700">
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
      <div className="mt-8">
        <PostForm action={updatePost.bind(null, post.id)} defaults={post} submitLabel="Save changes" savedNotice={saved === "1"} />
      </div>
    </div>
  );
}
