import type { WorkItem } from "@/lib/site";

/** Cover art for a work item — its image if it has one, otherwise a generated monogram cover. */
export default function WorkCover({ item, eager = false }: { item: WorkItem; eager?: boolean }) {
  if (item.image) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt=""
          loading={eager ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover grayscale transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-accent opacity-45 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-25" />
      </>
    );
  }

  const initials = item.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-105"
      style={{
        background:
          "radial-gradient(circle at 78% 18%, rgba(224,102,47,.55), transparent 55%), radial-gradient(circle at 10% 100%, rgba(193,89,45,.35), transparent 50%), #1d1915",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--cream) 1px, transparent 1px), linear-gradient(90deg, var(--cream) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <span className="display absolute -right-[0.06em] top-[0.02em] text-[clamp(140px,22vw,300px)] leading-none text-transparent opacity-60 [-webkit-text-stroke:1.5px_var(--cream)]">
        {initials}
      </span>
    </div>
  );
}
