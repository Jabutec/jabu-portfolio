"use client";

import { useState } from "react";
import { profile } from "@/lib/site";

/**
 * Profile photo. Shows a placeholder until a real image exists at `profile.photo`
 * (public/images/jabulani.jpg by default) — no code change needed once it's added.
 */
export default function Portrait({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(!profile.photo);

  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-night ${className}`}>
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(224,102,47,.45),transparent_60%)] text-cream">
          <div className="flex flex-col items-center gap-3 text-center">
            <svg viewBox="0 0 24 24" className="h-14 w-14 opacity-60" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path strokeLinecap="round" d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
            </svg>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/60">Photo coming soon</span>
          </div>
        </div>
      )}
    </div>
  );
}
