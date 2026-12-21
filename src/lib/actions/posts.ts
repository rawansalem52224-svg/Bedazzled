"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { sanitizePostHtml } from "@/lib/sanitize";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getCurrentProfile } from "@/lib/profile";
import { slugify } from "@/lib/slugify";
import { isBlogCategory } from "@/lib/data";

export type PostFormState = { status: "idle" | "error"; message?: string };

async function requireWriter() {
  const profile = await getCurrentProfile();
  if (!profile || (profile.role !== "writer" && profile.role !== "admin")) return null;
  return profile;
}

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function readFields(formData: FormData) {
  const coverImage = String(formData.get("cover_image") ?? "").trim();
  return {
    title: String(formData.get("title") ?? "").trim().slice(0, 200),
    excerpt: String(formData.get("excerpt") ?? "").trim().slice(0, 500),
    content: sanitizePostHtml(String(formData.get("content") ?? "").trim()),
    category: String(formData.get("category") ?? "").trim(),
    coverImage: /^https:\/\//i.test(coverImage) ? coverImage : "",
  };
}

function revalidatePublic(slug?: string) {
  revalidatePath("/");
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  revalidatePath("/admin/posts");
}

export async function createPost(_prevState: PostFormState, formData: FormData): Promise<PostFormState> {
  if (!isSupabaseConfigured) return { status: "error", message: "The database isn't connected yet." };

  const profile = await requireWriter();
  if (!profile) return { status: "error", message: "Only approved writers can create posts." };

  const { title, excerpt, content, category, coverImage } = readFields(formData);
  if (!title || !excerpt || !stripHtml(content) || !isBlogCategory(category)) {
    return { status: "error", message: "Fill in the title, summary, story, and category." };
  }

  const supabase = await createClient();
  const baseSlug = slugify(title) || "story";
  let slug = baseSlug;
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: existing } = await supabase!.from("posts").select("id").eq("slug", slug).maybeSingle();
    if (!existing) break;
    slug = `${baseSlug}-${Math.random().toString(36).slice(2, 6)}`;
  }

  const { data: created, error } = await supabase!
    .from("posts")
    .insert({
      slug,
      title,
      excerpt,
      content,
      category,
      cover_image: coverImage || null,
      status: "draft",
      author_id: profile.id,
      author_name: profile.full_name || "Bedazzled Youth",
    })
    .select("id")
    .single();

  if (error || !created) return { status: "error", message: "Couldn't save that post. Try again." };

  revalidatePath("/dashboard");
  revalidatePath("/admin/posts");
  redirect(`/dashboard/${created.id}/edit?saved=1`);
}

export async function updatePost(
  postId: string,
  _prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  if (!isSupabaseConfigured) return { status: "error", message: "The database isn't connected yet." };

  const profile = await requireWriter();
  if (!profile) return { status: "error", message: "Only approved writers can edit posts." };

  const { title, excerpt, content, category, coverImage } = readFields(formData);
  if (!title || !excerpt || !stripHtml(content) || !isBlogCategory(category)) {
    return { status: "error", message: "Fill in the title, summary, story, and category." };
  }

  const supabase = await createClient();
  const query = supabase!
    .from("posts")
    .update({ title, excerpt, content, category, cover_image: coverImage || null })
    .eq("id", postId);

  const { data, error } = await (profile.role === "admin" ? query : query.eq("author_id", profile.id))
    .select("slug")
    .maybeSingle();

  if (error || !data) return { status: "error", message: "Couldn't save changes." };

  revalidatePublic(data.slug);
  revalidatePath(`/dashboard/${postId}/edit`);
  return { status: "idle", message: "Saved." };
}

export async function setPostStatus(postId: string, status: "draft" | "published") {
  if (!isSupabaseConfigured) return;
  const profile = await requireWriter();
  if (!profile) return;

  const supabase = await createClient();
  const query = supabase!
    .from("posts")
    .update({ status, published_at: status === "published" ? new Date().toISOString() : null })
    .eq("id", postId);

  const { data } = await (profile.role === "admin" ? query : query.eq("author_id", profile.id))
    .select("slug")
    .maybeSingle();

  revalidatePublic(data?.slug);
}

export async function deletePost(postId: string) {
  if (!isSupabaseConfigured) return;
  const profile = await requireWriter();
  if (!profile) return;

  const supabase = await createClient();
  const query = supabase!.from("posts").delete().eq("id", postId);
  if (profile.role === "admin") await query;
  else await query.eq("author_id", profile.id);

  revalidatePublic();
  redirect(profile.role === "admin" ? "/admin/posts" : "/dashboard");
}
