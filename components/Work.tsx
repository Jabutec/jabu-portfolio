import Link from "next/link";
import { work } from "@/lib/site";
import WorkCover from "@/components/WorkCover";

export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-h"
      className="light border-t border-[var(--line)] pb-[clamp(96px,12vw,170px)] pt-[clamp(80px,10vw,140px)]"
    >
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="work-h" className="section-title">
            Selected work
            <br />
            <span className="text-accent-deep">&amp; projects</span>
          </h2>
          <p className="max-w-sm text-base text-[var(--soft)] sm:pb-3 sm:text-right">
            What I&apos;m building, where I work and who I&apos;ve built for. Tap a card to read more.
          </p>
        </div>

        <ul className="mt-[clamp(36px,5vw,64px)] grid gap-5 sm:grid-cols-2">
          {work.map((item, i) => (
            <li key={item.slug}>
              <Link
                href={`/work/${item.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-night text-cream outline-none transition-transform duration-200 [transition-timing-function:var(--ease-out)] focus-visible:ring-4 focus-visible:ring-accent/50 active:scale-[0.98]"
              >
                <WorkCover item={item} />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />

                <span className="display absolute left-6 top-5 text-lg text-cream/80">{String(i + 1).padStart(2, "0")}</span>
                <span className="absolute right-5 top-5 rounded-full border border-cream/20 bg-night/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/80 backdrop-blur-md">
                  {item.category}
                </span>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div>
                    <h3 className="display text-[clamp(32px,3.6vw,52px)]">{item.name}</h3>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-accent">{item.kind}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream text-night transition-[background-color,transform] duration-300 [transition-timing-function:var(--ease-out)] group-hover:-rotate-45 group-hover:bg-accent"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
