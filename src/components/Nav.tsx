"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button";
import { siteContent } from "@/lib/content";
import { AccountLinks } from "@/components/AccountLinks";

const links = [
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Stories" },
  { href: "/volunteer", label: "Volunteer" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-plum-100 bg-ivory/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
      >
        <Link
          href="/"
          className="font-heading text-lg font-bold tracking-tight text-plum-900 cursor-pointer"
          onClick={() => setOpen(false)}
        >
          {siteContent.orgName}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors duration-200 cursor-pointer",
                  active
                    ? "text-berry-600"
                    : "text-plum-900/80 hover:text-berry-600"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <AccountLinks className="flex items-center gap-5 border-l border-plum-100 pl-6" />
          {siteContent.donatePage.donationsOpen && (
            <Button href="/donate" variant="primary" className="px-5 py-2">
              Donate
            </Button>
          )}
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-md text-plum-900 md:hidden cursor-pointer"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-plum-100 bg-ivory md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-plum-900 hover:bg-plum-50 cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
            <AccountLinks
              className="mt-2 flex items-center gap-5 border-t border-plum-100 px-3 pt-4"
              onNavigate={() => setOpen(false)}
            />
            {siteContent.donatePage.donationsOpen && (
              <Button href="/donate" variant="primary" className="mt-2">
                Donate
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
