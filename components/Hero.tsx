"use client";

import dynamic from "next/dynamic";
import { FormEvent, useEffect, useRef, useState } from "react";
import { askKira, suggestions, type KiraReply } from "@/lib/kira";
import { profile } from "@/lib/site";

const KiraScene = dynamic(() => import("@/components/kira/KiraScene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center">
      <div className="h-24 w-24 animate-pulse rounded-full bg-accent/20" />
    </div>
  ),
});

const GREETING: KiraReply = {
  text: `Hi, I'm Kira! 👋 Welcome to ${profile.first}'s corner of the internet. Ask me anything about his work.`,
};

function useTypewriter(text: string, speed = 18) {
  // progress is keyed to the text, so a new reply restarts at 0 without a reset effect
  const [progress, setProgress] = useState({ text: "", n: 0 });
  const chars = Array.from(text); // keeps emoji intact
  const n = progress.text === text ? progress.n : 0;

  useEffect(() => {
    const total = Array.from(text).length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    const id = window.setInterval(() => {
      i = reduce ? total : i + 1;
      setProgress({ text, n: i });
      if (i >= total) window.clearInterval(id);
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);

  return { out: chars.slice(0, n).join(""), done: n >= chars.length };
}

export default function Hero() {
  const [reply, setReply] = useState<KiraReply>(GREETING);
  const [asked, setAsked] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [waveKey, setWaveKey] = useState(0);
  const [visible, setVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const { out, done } = useTypewriter(reply.text);

  // stop the WebGL render loop while the hero is off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function ask(q: string) {
    const trimmed = q.trim();
    if (!trimmed) return;
    setAsked(trimmed);
    setReply(askKira(trimmed));
    setQuestion("");
    if (/\b(hi|hello|hey|bye|thanks?)\b/i.test(trimmed)) setWaveKey((k) => k + 1);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(question);
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      className="dark relative flex min-h-[100svh] flex-col items-center overflow-hidden pb-14 pt-24 sm:pt-28"
    >
      {/* warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(224,102,47,.35), transparent 65%)" }}
      />

      <p className="rise relative z-10 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--soft)] sm:text-sm">
        {profile.role}
      </p>

      {/* Name sits behind Kira */}
      <div className="relative z-0 mt-2 flex w-full flex-1 flex-col items-center justify-center">
        <h1
          className="display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[58%] select-none text-center text-[clamp(64px,19vw,260px)] text-cream"
        >
          <span className="block">Jabulani</span>
          <span className="block text-transparent [-webkit-text-stroke:1.5px_var(--cream)] opacity-80">
            Mokoena
          </span>
        </h1>

        <div className="relative z-10 h-[44svh] min-h-[280px] w-full max-w-[560px] sm:h-[52svh]">
          <KiraScene talking={!done} waveKey={waveKey} active={visible} />
        </div>
      </div>

      {/* Chat */}
      <div className="wrap relative z-20 mt-2 flex flex-col items-center">
        <div className="w-full max-w-xl">
          {asked && (
            <p className="mb-2 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-cream/10 px-4 py-2 text-sm text-cream/80">
              {asked}
            </p>
          )}
          <div
            className="relative rounded-3xl rounded-tl-md border border-[var(--line)] bg-night/70 px-5 py-4 shadow-2xl shadow-black/40 backdrop-blur-xl"
            aria-live="polite"
          >
            <p className="mb-1 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" /> Kira
            </p>
            <p className="min-h-[3em] text-[15px] leading-relaxed text-cream sm:text-base">
              <span className="sr-only">{reply.text}</span>
              <span aria-hidden="true">
                {out}
                {!done && <span className="caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-accent" />}
              </span>
            </p>
            {reply.link && done && (
              <a
                href={reply.link.href}
                target={reply.link.href.startsWith("http") || reply.link.href.endsWith(".pdf") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                {reply.link.label} →
              </a>
            )}
          </div>

          <form onSubmit={onSubmit} className="mt-3 flex items-center gap-2 rounded-full border border-[var(--line)] bg-cream/5 p-1.5 pl-5 backdrop-blur-xl focus-within:border-accent/70">
            <label htmlFor="kira-q" className="sr-only">
              Ask Kira a question
            </label>
            <input
              id="kira-q"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask Kira anything…"
              autoComplete="off"
              maxLength={200}
              className="min-w-0 flex-1 bg-transparent text-base text-cream outline-none placeholder:text-cream/40"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-night transition-transform hover:scale-105 active:scale-95 disabled:opacity-40"
              disabled={!question.trim()}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-medium text-cream/70 transition-colors hover:border-accent hover:text-cream"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
