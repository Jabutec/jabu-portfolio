import { projects, socials } from "@/lib/site";
import { Arrow } from "@/components/SocialIcon";

const github = socials.find((s) => s.key === "github")!.href;

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-h" className="light border-t border-[var(--line)] pb-[clamp(96px,12vw,170px)] pt-[clamp(80px,10vw,140px)]">
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="work-h" className="section-title">
            Selected work
          </h2>
          <p className="max-w-sm text-base text-[var(--soft)] sm:pb-3 sm:text-right">
            A few things I&apos;ve built so far — data pipelines, fintech and transport.
          </p>
        </div>

        <div className="mt-[clamp(36px,5vw,64px)] grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className="group relative flex flex-col overflow-hidden rounded-[28px] bg-night text-cream"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-accent mix-blend-multiply opacity-45 transition-opacity duration-500 group-hover:opacity-25" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-transparent" />
                <span className="display absolute left-6 top-5 text-lg text-cream/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="relative -mt-14 flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{p.tagline}</p>
                <h3 className="display mt-2 text-[clamp(34px,3.6vw,52px)]">{p.name}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-cream/70">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-cream/15 px-3 py-1 text-xs text-cream/75">
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-7 self-start border border-cream/20 text-cream hover:bg-cream hover:text-night"
                >
                  View on GitHub
                  <Arrow />
                </a>
              </div>
            </article>
          ))}

          {/* placeholder for what's next */}
          <article className="flex min-h-[320px] flex-col justify-between rounded-[28px] border-2 border-dashed border-[var(--line)] p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">In the lab</p>
              <h3 className="display mt-2 text-[clamp(34px,3.6vw,52px)]">Next project</h3>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[var(--soft)]">
                Something new is being built at Flexure. Follow along on GitHub to see it before it ships.
              </p>
            </div>
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8 self-start">
              Follow on GitHub
              <Arrow />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
