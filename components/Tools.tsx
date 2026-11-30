import { tools } from "@/lib/site";

function Row({ items, reverse, outline }: { items: string[]; reverse?: boolean; outline?: boolean }) {
  // the list is rendered twice so translating by -50% loops seamlessly
  const doubled = [...items, ...items];
  return (
    <div className="marquee overflow-hidden" aria-hidden="true">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {doubled.map((t, i) => (
          <div key={`${t}-${i}`} className="flex shrink-0 items-center">
            <span
              className={`display px-[clamp(14px,2vw,28px)] text-[clamp(40px,6.4vw,96px)] ${
                outline ? "text-transparent [-webkit-text-stroke:1.5px_var(--cream)] opacity-70" : "text-cream"
              }`}
            >
              {t}
            </span>
            <span className="text-[clamp(20px,2.4vw,34px)] text-accent">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Tools() {
  const half = Math.ceil(tools.length / 2);
  return (
    <section id="tools" aria-labelledby="tools-h" className="dark overflow-hidden py-[clamp(72px,9vw,128px)]">
      <div className="wrap mb-[clamp(28px,4vw,48px)] flex items-end justify-between gap-6">
        <h2 id="tools-h" className="section-title">
          Tools I work with
        </h2>
        <p className="hidden max-w-xs pb-3 text-right text-[var(--soft)] md:block">
          Languages, frameworks and platforms I reach for every day.
        </p>
      </div>

      {/* accessible list; the marquees below are decorative copies */}
      <ul className="sr-only">
        {tools.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="flex flex-col gap-2">
        <Row items={tools.slice(0, half)} />
        <Row items={[...tools.slice(half), ...tools.slice(0, 2)]} reverse outline />
      </div>
    </section>
  );
}
