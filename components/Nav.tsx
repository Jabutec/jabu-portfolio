"use client";

import Link from "next/link";
import { useState } from "react";
import { profile } from "@/lib/site";

// absolute paths so the nav works from sub-pages (/about, /work/…) too
const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#play", label: "Play" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed left-1/2 z-50 w-[min(760px,calc(100%-32px))] -translate-x-1/2"
      style={{ top: "calc(12px + env(safe-area-inset-top, 0px))" }}
    >
      <nav className="flex items-center justify-between rounded-full border border-cream/15 bg-night/60 py-1.5 pl-5 pr-1.5 text-cream shadow-lg shadow-black/20 backdrop-blur-2xl">
        <Link href="/" className="display text-xl tracking-wide">
          {profile.first}
          <span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 rounded-full bg-cream px-5 py-2 text-sm font-semibold text-night transition-colors hover:bg-accent"
          >
            View CV
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-cream/10 sm:hidden"
        >
          <span className="flex flex-col gap-[5px]">
            <span className={`h-[1.5px] w-4 bg-cream transition-transform ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
            <span className={`h-[1.5px] w-4 bg-cream transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-[1.5px] w-4 bg-cream transition-transform ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div className="mt-2 flex flex-col gap-1 rounded-3xl border border-cream/15 bg-night/85 p-2 shadow-xl backdrop-blur-2xl sm:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-cream transition-colors hover:bg-cream/10"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="rounded-2xl bg-cream px-4 py-3 text-sm font-semibold text-night"
          >
            View CV
          </a>
        </div>
      )}
    </header>
  );
}
