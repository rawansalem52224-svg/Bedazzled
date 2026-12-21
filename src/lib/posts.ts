import { createClient } from "@/lib/supabase/server";
import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { BlogPost } from "@/lib/data";
import type { Post } from "@/lib/types";

function toBlogPost(post: Post): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    date: (post.published_at ?? post.created_at).slice(0, 10),
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    authorName: post.author_name,
    coverImage: post.cover_image,
  };
}

/** Published stories, newest first. Empty until Supabase is connected. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error || !data) return [];
  return (data as Post[]).map(toBlogPost);
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = createPublicClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) return null;
  return toBlogPost(data as Post);
}

/** Every post (drafts too) by one author, for the writer dashboard. */
export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase!
    .from("posts")
    .select("*")
    .eq("author_id", authorId)
    .order("updated_at", { ascending: false });

  if (error || !data) return [];
  return data as Post[];
}

/** Every post by every author, for the admin dashboard. */
export async function getAllPostsForAdmin(): Promise<Post[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase!
    .from("posts")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error || !data) return [];
  return data as Post[];
}

export async function getPostById(id: string): Promise<Post | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data, error } = await supabase!.from("posts").select("*").eq("id", id).maybeSingle();

  if (error || !data) return null;
  return data as Post;
}
