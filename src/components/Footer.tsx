import Link from "next/link";
import { AtSign, Mail, MapPin } from "lucide-react";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const footerLinkClass = cn(
  "relative inline-block w-fit py-1 text-ivory/80 hover:text-gold-300 cursor-pointer",
  "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0",
  "after:bg-gold-300 after:transition-transform after:duration-300 hover:after:scale-x-100"
);

export function Footer() {
  return (
    <footer className="mt-24 border-t border-plum-100 bg-plum-900 text-ivory/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-semibold text-ivory">
            {siteContent.orgName}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/70">
            {siteContent.footer.tagline}
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          <Link href="/about" className={footerLinkClass}>
            About
          </Link>
          <Link href="/gallery" className={footerLinkClass}>
            Gallery
          </Link>
          <Link href="/events" className={footerLinkClass}>
            Events
          </Link>
          <Link href="/blog" className={footerLinkClass}>
            Stories
          </Link>
          <Link href="/volunteer" className={footerLinkClass}>
            Volunteer
          </Link>
          <Link href="/write-for-us" className={footerLinkClass}>
            Write for us
          </Link>
          <Link href="/login" className={footerLinkClass}>
            Team sign-in
          </Link>
          {siteContent.donatePage.donationsOpen && (
            <Link href="/donate" className={footerLinkClass}>
              Donate
            </Link>
          )}
        </nav>

        <div className="text-sm text-ivory/80">
          <p className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" className="text-gold-300" />
            {siteContent.contact.location}
          </p>
          {siteContent.contact.email && (
          <a
            href={`mailto:${siteContent.contact.email}`}
            className="mt-2 flex items-center gap-2 hover:text-gold-300 cursor-pointer"
          >
            <Mail size={16} aria-hidden="true" className="text-gold-300" />
            {siteContent.contact.email}
          </a>
          )}
          <a
            href={siteContent.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center gap-2 hover:text-gold-300 cursor-pointer"
          >
            <AtSign size={16} aria-hidden="true" className="text-gold-300" />
            {siteContent.contact.instagramHandle}
          </a>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-4 py-5 text-center text-xs text-ivory/50 sm:px-6">
        © {new Date().getFullYear()} {siteContent.orgName}.{siteContent.footer.copyrightNote ? ` ${siteContent.footer.copyrightNote}` : ""}
      </div>
    </footer>
  );
}
