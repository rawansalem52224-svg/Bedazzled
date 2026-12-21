"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getCurrentProfile, getCurrentUser } from "@/lib/profile";
import { isPositionId, POSITIONS } from "@/lib/positions";

export type ApplicationState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string, max = 4000) {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

export async function submitApplication(
  _prevState: ApplicationState,
  formData: FormData
): Promise<ApplicationState> {
  if (!isSupabaseConfigured) {
    return { status: "error", message: "Applications aren't open yet. Please check back soon." };
  }

  const position = field(formData, "position", 40);
  if (!isPositionId(position)) {
    return { status: "error", message: "Something went wrong. Please refresh and try again." };
  }

  const user = await getCurrentUser();
  if (POSITIONS[position].requiresAccount && !user) {
    return { status: "error", message: "Sign in before submitting this application." };
  }

  const fullName = field(formData, "full_name", 200);
  const email = user?.email ?? field(formData, "email", 320);
  const phone = field(formData, "phone", 40);
  const adult = field(formData, "adult", 3);
  const interests = formData
    .getAll("interests")
    .map((v) => String(v).trim())
    .filter(Boolean)
    .join(", ")
    .slice(0, 500);
  const pitch = field(formData, "pitch");
  const sampleLink = field(formData, "sample_link", 500);
  const message = field(formData, "message");

  if (!fullName) return { status: "error", message: "Enter your name." };
  if (!EMAIL_RE.test(email)) return { status: "error", message: "Enter a valid email address." };
  if (adult !== "yes" && adult !== "no") {
    return { status: "error", message: "Let us know if you're 18 or older." };
  }
  if (position === "blog_writer" && !pitch) {
    return { status: "error", message: "Tell us what your first post would be about." };
  }
  if (sampleLink && !/^https?:\/\//i.test(sampleLink)) {
    return { status: "error", message: "The sample link should start with https://" };
  }

  const supabase = await createClient();
  const { error } = await supabase!.from("applications").insert({
    position,
    applicant_id: user?.id ?? null,
    full_name: fullName,
    email,
    phone: phone || null,
    is_adult: adult === "yes",
    interests,
    pitch,
    sample_link: sampleLink || null,
    message,
  });

  if (error) {
    return { status: "error", message: "Something went wrong submitting your application. Please try again." };
  }

  revalidatePath("/admin/applications");
  return {
    status: "success",
    message:
      adult === "no"
        ? "Thank you! We'll email you within a week, including a short permission form for a parent or guardian."
        : "Thank you! We'll email you within a week.",
  };
}

export async function reviewApplication(
  applicationId: string,
  decision: "approved" | "rejected" | "pending"
): Promise<void> {
  if (!isSupabaseConfigured) return;

  const profile = await getCurrentProfile();
  if (!profile || profile.role !== "admin") return;

  const supabase = await createClient();
  const { data: application } = await supabase!
    .from("applications")
    .select("*")
    .eq("id", applicationId)
    .maybeSingle();
  if (!application) return;

  const { error } = await supabase!
    .from("applications")
    .update({ status: decision })
    .eq("id", applicationId);
  if (error) return;

  // Approving a blog writer gives their account publishing access.
  if (application.position === "blog_writer" && application.applicant_id) {
    const { data: applicant } = await supabase!
      .from("profiles")
      .select("role")
      .eq("id", application.applicant_id)
      .maybeSingle();

    if (applicant && applicant.role !== "admin") {
      await supabase!
        .from("profiles")
        .update({ role: decision === "approved" ? "writer" : "reader" })
        .eq("id", application.applicant_id);
    }
  }

  revalidatePath("/admin");
  revalidatePath("/admin/applications");
}

export async function deleteApplication(applicationId: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const profile = await getCurrentProfile();
  if (!profile || profile.role !== "admin") return;

  const supabase = await createClient();
  await supabase!.from("applications").delete().eq("id", applicationId);

  revalidatePath("/admin");
  revalidatePath("/admin/applications");
}
