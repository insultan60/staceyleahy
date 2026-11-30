"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { agent } from "@/content/site";

/** Sticky "Book a call / Call" bar on phones and tablets. Hidden on the booking page itself. */
export default function MobileCtaBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/book")) return null;
  return (
    <>
      {/* Spacer so the bar never covers the end of the page */}
      <div aria-hidden="true" className="h-[68px] xl:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-gold-500/40 bg-forest-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur xl:hidden">
        <Link
          href="/book"
          className="btn-gold flex h-[68px] items-center justify-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase"
        >
          <CalendarIcon /> Book a call
        </Link>
        <a
          href={agent.phoneHref}
          className="flex h-[68px] items-center justify-center gap-2 text-xs font-semibold tracking-[0.16em] text-ivory uppercase"
        >
          <PhoneIcon /> {agent.phone}
        </a>
      </div>
    </>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}
