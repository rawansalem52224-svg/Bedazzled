import type { BlogCategory } from "@/lib/data";
import type { PositionId } from "@/lib/positions";

export type Role = "reader" | "writer" | "admin";
export type ApplicationStatus = "pending" | "approved" | "rejected";
export type PostStatus = "draft" | "published";

export type Profile = {
  id: string;
  full_name: string;
  role: Role;
  created_at: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Sanitized HTML from the post editor. */
  content: string;
  cover_image: string | null;
  category: BlogCategory;
  status: PostStatus;
  author_id: string;
  author_name: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Application = {
  id: string;
  position: PositionId;
  applicant_id: string | null;
  full_name: string;
  email: string;
  phone: string | null;
  is_adult: boolean;
  interests: string;
  pitch: string;
  sample_link: string | null;
  message: string;
  status: ApplicationStatus;
  created_at: string;
};
