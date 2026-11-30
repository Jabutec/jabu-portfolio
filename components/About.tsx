"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { about, socials } from "@/lib/site";
import SocialIcon, { Arrow } from "@/components/SocialIcon";
import Portrait from "@/components/Portrait";

/** Bio paragraphs whose words start faint and ink in as the block scrolls through view. */
function InkFill({ children }: { children: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top hits 85% of the viewport, 1 when its bottom reaches 45%
      const start = vh * 0.85;
      const end = vh * 0.45;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      const lit = p * words.length;
      words.forEach((w, i) => {
        w.style.opacity = String(0.18 + 0.82 * Math.min(1, Math.max(0, lit - i)));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="space-y-4 text-[clamp(18px,1.6vw,23px)] font-medium leading-[1.45]">
      {children.map((para, pi) => (
        <p key={pi}>
          {para.split(" ").map((word, wi) => (
            <span key={wi} data-w className="transition-opacity duration-150" style={{ opacity: 0.18 }}>
              {word}{" "}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="light py-[clamp(96px,12vw,170px)]">
      <div className="wrap">
        <h2 id="about-h" className="section-title">
          About me
        </h2>

        <div className="mt-[clamp(28px,4vw,56px)] grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="flex flex-col gap-8">
            <Portrait className="aspect-[4/5] w-full max-w-[420px]" />
            <p className="display text-[clamp(30px,3.4vw,52px)] leading-[1.02] text-balance">
              {about.hook[0]}
              <br />
              <span className="text-accent-deep">{about.hook[1]}</span>
            </p>
          </div>

          <div>
            <InkFill>{[about.intro, ...about.paragraphs]}</InkFill>

            <p className="mt-5 text-[clamp(18px,1.6vw,23px)] font-semibold italic leading-snug text-accent-deep">
              {about.quip[0]}
              <br />
              {about.quip[1]}
            </p>

            <dl className="mt-10 grid gap-x-8 border-t border-[var(--line)] sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--soft)]">{f.label}</dt>
                  <dd className="text-right text-sm font-semibold">{f.value}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4 sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--soft)]">Status</dt>
                <dd className="flex items-center gap-2 text-sm font-semibold">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  Open to opportunities
                </dd>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-2.5">
              <Link href="/about" className="btn btn-ink">
                More about me
                <Arrow />
              </Link>
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target={s.key === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="social"
                >
                  <SocialIcon name={s.key} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
