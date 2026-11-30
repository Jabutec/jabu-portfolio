import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WorkCover from "@/components/WorkCover";
import { Arrow } from "@/components/SocialIcon";
import { getWork, profile, work } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// only the slugs in lib/site.ts exist; anything else 404s
export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getWork((await params).slug);
  if (!item) return {};
  return {
    title: `${item.name} — ${profile.name}`,
    description: item.summary,
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) notFound();

  const idx = work.findIndex((w) => w.slug === slug);
  const next = work[(idx + 1) % work.length];

  const meta = [
    { label: "Type", value: item.kind },
    { label: "Role", value: item.role },
    { label: "Location", value: item.location },
    { label: "Status", value: item.status },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));

  return (
    <main id="top" className="min-h-screen">
      <Nav />

      {/* cover */}
      <header className="dark relative overflow-hidden">
        <div className="relative h-[clamp(380px,62svh,640px)]">
          <WorkCover item={item} eager />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" />
          <div className="wrap absolute inset-x-0 bottom-0 pb-[clamp(32px,5vw,64px)]">
            <Link href="/#work" className="text-sm font-semibold text-cream/70 transition-colors hover:text-accent">
              ← All work
            </Link>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item.category}</p>
            <h1 className="display mt-2 text-[clamp(52px,10vw,150px)]">{item.name}</h1>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-cream/75 sm:text-base">{item.kind}</p>
          </div>
        </div>
      </header>

      {/* write-up */}
      <section className="light py-[clamp(64px,9vw,120px)]">
        <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div>
            <p className="text-[clamp(20px,2vw,28px)] font-medium leading-snug text-balance">{item.summary}</p>
            <div className="mt-8 space-y-5 text-[clamp(17px,1.3vw,19px)] leading-[1.75] text-[var(--soft)]">
              {item.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {item.highlights && (
              <div className="mt-10 rounded-3xl bg-night p-6 text-cream sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item.highlights.title}</p>
                <ul className="mt-4 space-y-3">
                  {item.highlights.items.map((h) => (
                    <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-cream/85 sm:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="self-start lg:sticky lg:top-28">
            <dl className="border-t border-[var(--line)]">
              {meta.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--soft)]">{m.label}</dt>
                  <dd className="text-right text-sm font-semibold">{m.value}</dd>
                </div>
              ))}
            </dl>

            {item.stack && (
              <div className="mt-6 flex flex-wrap gap-2">
                {item.stack.map((s) => (
                  <span key={s} className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            )}

            {item.links && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {item.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                    {l.label}
                    <Arrow />
                  </a>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* next project */}
      {next.slug !== item.slug && (
        <Link href={`/work/${next.slug}`} className="dark group block border-t border-[var(--line)]">
          <div className="wrap flex items-center justify-between gap-6 py-[clamp(40px,6vw,80px)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--soft)]">Next</p>
              <p className="display mt-2 text-[clamp(36px,6vw,88px)] transition-colors group-hover:text-accent">{next.name}</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-accent">{next.kind}</p>
            </div>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-cream text-night transition-[background-color,transform] duration-300 group-hover:-rotate-45 group-hover:bg-accent">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </Link>
      )}

      <Footer />
    </main>
  );
}
