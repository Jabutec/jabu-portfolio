"use client";

import Link from "next/link";
import { KeyboardEvent, useRef, useSyncExternalStore } from "react";
import { about, getWork, nowBuilding, profile, work } from "@/lib/site";
import Portrait from "@/components/Portrait";
import { Arrow } from "@/components/SocialIcon";

const TABS = [
  { id: "intro", label: "Introduction" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "now", label: "What I'm working on" },
] as const;

type TabId = (typeof TABS)[number]["id"];

// The active tab lives in the URL hash (/about#experience) so tabs can be linked to directly.
function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
const readHash = () => window.location.hash.slice(1);
const serverHash = () => "";

export default function AboutTabs() {
  const hash = useSyncExternalStore(subscribe, readHash, serverHash);
  const active: TabId = TABS.some((t) => t.id === hash) ? (hash as TabId) : "intro";
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(id: TabId, focus = false) {
    history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    if (focus) tabRefs.current[TABS.findIndex((t) => t.id === id)]?.focus();
  }

  function onKey(e: KeyboardEvent) {
    const i = TABS.findIndex((t) => t.id === active);
    const next =
      e.key === "ArrowRight" ? (i + 1) % TABS.length
      : e.key === "ArrowLeft" ? (i - 1 + TABS.length) % TABS.length
      : e.key === "Home" ? 0
      : e.key === "End" ? TABS.length - 1
      : -1;
    if (next === -1) return;
    e.preventDefault();
    select(TABS[next].id, true);
  }

  return (
    <div>
      <div className="sticky top-[calc(76px+env(safe-area-inset-top,0px))] z-30 -mx-[var(--gut)] overflow-x-auto px-[var(--gut)] py-3 [scrollbar-width:none]">
        <div
          role="tablist"
          aria-label="About sections"
          onKeyDown={onKey}
          className="inline-flex gap-1 rounded-full border border-[var(--line)] bg-cream/85 p-1 shadow-sm backdrop-blur-xl"
        >
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={active === t.id ? 0 : -1}
              onClick={() => select(t.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${
                active === t.id ? "bg-night text-cream" : "text-night/60 hover:text-night"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {TABS.map((t) => (
        <div
          key={t.id}
          id={`panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.id}`}
          hidden={active !== t.id}
          tabIndex={0}
          className="rise pt-[clamp(28px,4vw,48px)] outline-none"
        >
          {active === t.id && <Panel id={t.id} />}
        </div>
      ))}
    </div>
  );
}

function Panel({ id }: { id: TabId }) {
  if (id === "intro") return <Intro />;
  if (id === "experience") return <Experience />;
  if (id === "projects") return <Projects />;
  return <Now />;
}

const prose = "space-y-5 text-[clamp(17px,1.3vw,19px)] leading-[1.75] text-[var(--soft)]";
const kicker = "text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep";

function Intro() {
  return (
    <article className="mx-auto max-w-3xl">
      <p className={kicker}>Introduction</p>
      <h2 className="display mt-3 text-[clamp(40px,6vw,80px)]">Hi, I&apos;m {profile.first}.</h2>

      <Portrait className="mt-8 aspect-[4/5] w-full sm:float-right sm:mb-6 sm:ml-8 sm:mt-2 sm:w-[44%]" />

      <div className={`${prose} mt-8`}>
        <p className="text-[clamp(19px,1.6vw,23px)] font-medium leading-snug text-[var(--ink)]">{about.intro}</p>
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>
          I&apos;m studying towards a BSc in Information Technology at North-West University, and I&apos;ve learnt as
          much from building real things as from the classroom. I like problems where the data is messy and the people
          using the result aren&apos;t technical — that gap is where good software earns its keep.
        </p>
        <p>
          My day job is remote software development for Jetleads Agency in Sydney. Around that I freelance as a web
          developer for brands and agencies, and I keep a couple of my own products on the go — ZakaScore, and a piece
          jobs platform I&apos;m building right now.
        </p>
        <p>
          Off the keyboard I&apos;m into football, graphic design and photography. I speak English, Sesotho and isiZulu,
          and I care a lot about building tools that work for the communities I come from.
        </p>
      </div>

      <dl className="clear-both mt-10 grid gap-x-8 border-t border-[var(--line)] sm:grid-cols-2">
        {about.facts.map((f) => (
          <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-4">
            <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--soft)]">{f.label}</dt>
            <dd className="text-right text-sm font-semibold">{f.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function Experience() {
  const jetleads = getWork("jetleads-agency")!;
  const freelance = work.filter((w) => w.category === "Freelance");

  return (
    <div className="mx-auto max-w-4xl">
      <p className={kicker}>Experience</p>
      <h2 className="display mt-3 text-[clamp(40px,6vw,80px)]">Where I work</h2>

      <ol className="relative mt-10 border-l-2 border-[var(--line)] pl-6 sm:pl-10">
        <li className="relative pb-12">
          <span className="absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-4 border-cream bg-accent sm:-left-[49px]" />
          <p className="text-sm font-semibold text-accent-deep">{jetleads.status}</p>
          <h3 className="display mt-1 text-[clamp(30px,3.6vw,48px)]">{jetleads.name}</h3>
          <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--soft)]">
            {jetleads.role} · {jetleads.location}
          </p>
          <div className={`${prose} mt-5`}>
            <p>{jetleads.summary}</p>
            {jetleads.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {jetleads.highlights && (
            <div className="mt-6 rounded-3xl bg-night p-6 text-cream sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{jetleads.highlights.title}</p>
              <ul className="mt-4 space-y-3">
                {jetleads.highlights.items.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-cream/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link href={`/work/${jetleads.slug}`} className="btn btn-ghost mt-6">
            Read more
            <Arrow />
          </Link>
        </li>

        {freelance.map((f) => (
          <li key={f.slug} className="relative pb-10 last:pb-0">
            <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-night sm:-left-[47px]" />
            <p className="text-sm font-semibold text-[var(--soft)]">Freelance · {f.status}</p>
            <h3 className="display mt-1 text-[clamp(26px,2.8vw,38px)]">{f.name}</h3>
            <p className={`${prose} mt-3`}>{f.summary}</p>
            <Link href={`/work/${f.slug}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-deep underline-offset-4 hover:underline">
              Read more →
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Projects() {
  const z = getWork("zakascore")!;
  return (
    <div className="mx-auto max-w-4xl">
      <p className={kicker}>Projects</p>
      <h2 className="display mt-3 text-[clamp(40px,6vw,80px)]">{z.name}</h2>
      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--soft)]">
        {z.kind} · {z.status}
      </p>

      <div className="mt-8 grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className={prose}>
          <p className="text-[clamp(19px,1.6vw,23px)] font-medium leading-snug text-[var(--ink)]">{z.summary}</p>
          {z.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {z.highlights && (
          <div className="self-start rounded-3xl bg-night p-6 text-cream sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{z.highlights.title}</p>
            <ul className="mt-4 space-y-3">
              {z.highlights.items.map((h) => (
                <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-cream/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-2.5">
        <Link href={`/work/${z.slug}`} className="btn btn-ink">
          Project page
          <Arrow />
        </Link>
        {z.links?.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            {l.label}
            <Arrow />
          </a>
        ))}
      </div>
    </div>
  );
}

function Now() {
  const n = nowBuilding;
  return (
    <div className="mx-auto max-w-4xl">
      <p className={kicker}>What I&apos;m working on</p>
      <h2 className="display mt-3 text-[clamp(40px,6vw,80px)]">{n.name}</h2>
      <p className="mt-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--soft)]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-deep" />
        </span>
        {n.status} · {n.tagline}
      </p>

      <div className={`${prose} mt-8 max-w-3xl`}>
        <p className="text-[clamp(19px,1.6vw,23px)] font-medium leading-snug text-[var(--ink)]">{n.summary}</p>
        {n.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {n.features.map((f, i) => (
          <li key={f.title} className="rounded-3xl border border-[var(--line)] p-6">
            <span className="display text-lg text-accent-deep">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 text-lg font-bold">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--soft)]">{f.text}</p>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-[15px] text-[var(--soft)]">
        Want to follow along, or have ideas for it?{" "}
        <Link href="/#contact" className="font-semibold text-accent-deep underline underline-offset-4">
          Get in touch
        </Link>
        .
      </p>
    </div>
  );
}
