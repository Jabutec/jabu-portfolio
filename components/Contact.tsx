"use client";

import { useState, FormEvent } from "react";
import { profile, socials } from "@/lib/site";
import SocialIcon, { Arrow } from "@/components/SocialIcon";

const field =
  "mt-2 w-full rounded-2xl border border-cream/15 bg-cream/[0.04] px-4 py-3.5 text-base text-cream outline-none transition-colors placeholder:text-cream/35 focus:border-accent";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" aria-labelledby="contact-h" className="dark relative overflow-hidden pb-16 pt-[clamp(96px,12vw,170px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[20vmin] top-0 h-[60vmin] w-[60vmin] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(224,102,47,.35), transparent 65%)" }}
      />

      <div className="wrap relative">
        <h2 id="contact-h" className="display text-[clamp(64px,14vw,210px)]">
          Let&apos;s <span className="text-accent">talk</span>
        </h2>

        <div className="mt-[clamp(32px,5vw,64px)] grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="max-w-md text-[clamp(18px,1.6vw,22px)] leading-relaxed text-[var(--soft)]">
              Open to roles, freelance builds and interesting data problems. Tell me what you&apos;re working on and
              I&apos;ll get back to you.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-block break-all text-[clamp(18px,2vw,26px)] font-semibold underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
            >
              {profile.email}
            </a>

            <div className="mt-8 flex flex-wrap gap-2.5">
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

          <form onSubmit={handleSubmit} className="rounded-[28px] border border-cream/10 bg-cream/[0.03] p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-cream/80">
                  Name
                </label>
                <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-cream/80">
                  Email
                </label>
                <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} placeholder="you@example.com" />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="text-sm font-medium text-cream/80">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${field} resize-none`}
                placeholder="What are you working on?"
              />
            </div>
            <button type="submit" className="btn mt-6 bg-accent text-night hover:bg-cream">
              Send message
              <Arrow />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
