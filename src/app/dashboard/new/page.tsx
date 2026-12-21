import { createPost } from "@/lib/actions/posts";
import { PostForm } from "@/components/PostForm";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="font-heading text-xl font-bold text-plum-900">New post</h1>
      <p className="mt-1 text-sm text-plum-900/70">Saved as a draft first. Publish it when it&rsquo;s ready.</p>
      <div className="mt-8">
        <PostForm action={createPost} submitLabel="Save draft" />
      </div>
    </div>
  );
}
