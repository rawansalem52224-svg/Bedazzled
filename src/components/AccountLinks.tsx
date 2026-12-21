"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { signOut } from "@/lib/actions/auth";
import type { Role } from "@/lib/types";

/**
 * Shows "Dashboard" and "Sign out" when someone on the team is signed in.
 * Checked in the browser so the public pages stay fast and cacheable.
 */
export function AccountLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const [role, setRole] = useState<Role | null>(null);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    let cancelled = false;

    async function load() {
      const { data } = await supabase!.auth.getUser();
      if (cancelled) return;
      if (!data.user) {
        setSignedIn(false);
        setRole(null);
        return;
      }
      setSignedIn(true);
      const { data: profile } = await supabase!.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
      if (!cancelled) setRole((profile?.role as Role) ?? "reader");
    }

    load();
    const { data: sub } = supabase.auth.onAuthStateChange(() => load());
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  if (!signedIn) return null;

  const dashboardHref = role === "admin" ? "/admin" : role === "writer" ? "/dashboard" : null;

  return (
    <div className={className}>
      {dashboardHref && (
        <Link href={dashboardHref} onClick={onNavigate} className="text-sm font-bold text-berry-600 hover:text-plum-900">
          Dashboard
        </Link>
      )}
      <form action={signOut}>
        <button type="submit" className="cursor-pointer text-sm font-medium text-plum-900/70 hover:text-berry-600">
          Sign out
        </button>
      </form>
    </div>
  );
}
