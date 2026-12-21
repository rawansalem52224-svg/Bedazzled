import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getCurrentUser } from "@/lib/profile";
import type { PositionId } from "@/lib/positions";
import type { Application } from "@/lib/types";

/** The signed-in person's latest application for one position, if any. */
export async function getMyApplication(position: PositionId): Promise<Application | null> {
  if (!isSupabaseConfigured) return null;
  const user = await getCurrentUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data, error } = await supabase!
    .from("applications")
    .select("*")
    .eq("applicant_id", user.id)
    .eq("position", position)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return null;
  return data as Application;
}

/** Every application for every position, newest first (admins only, enforced by the database). */
export async function getAllApplications(): Promise<Application[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase!
    .from("applications")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as Application[];
}
