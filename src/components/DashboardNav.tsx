"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function DashboardNav({ tabs }: { tabs: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="mt-8 flex flex-wrap gap-6 border-b border-plum-100">
      {tabs.map((tab) => {
        const active = tab.href === "/admin" ? pathname === "/admin" : pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "-mb-px border-b-2 pb-3 text-sm font-bold transition-colors",
              active ? "border-berry-600 text-berry-600" : "border-transparent text-plum-900/70 hover:text-plum-900"
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
