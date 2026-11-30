import { tools } from "@/lib/site";
import { ToolIcon } from "@/components/ToolIcons";

export default function Tools() {
  // the list is rendered twice so translating by -50% loops seamlessly
  const doubled = [...tools, ...tools];

  return (
    <section id="tools" aria-labelledby="tools-h" className="dark overflow-hidden py-[clamp(48px,6vw,80px)]">
      <div className="wrap mb-[clamp(20px,3vw,32px)] flex items-end justify-between gap-6">
        <h2 id="tools-h" className="display text-[clamp(28px,3.6vw,48px)]">
          Tools I work with
        </h2>
        <p className="hidden max-w-xs pb-1 text-right text-sm text-[var(--soft)] md:block">
          Languages, frameworks and platforms I reach for every day.
        </p>
      </div>

      {/* accessible list; the marquee below is a decorative copy */}
      <ul className="sr-only">
        {tools.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="marquee overflow-hidden" aria-hidden="true">
        <div className="marquee-track" style={{ "--marquee-speed": "45s" } as React.CSSProperties}>
          {doubled.map((t, i) => (
            <div
              key={`${t}-${i}`}
              title={t}
              className="mx-[clamp(6px,0.8vw,10px)] grid h-[clamp(56px,6vw,72px)] w-[clamp(56px,6vw,72px)] shrink-0 place-items-center rounded-2xl border border-[var(--line)] bg-cream/[0.04] transition-colors hover:border-accent/60 hover:bg-cream/[0.08]"
            >
              <ToolIcon tool={t} className="h-[45%] w-[45%]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
