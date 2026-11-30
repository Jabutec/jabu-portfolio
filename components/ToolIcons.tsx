import {
  siFigma,
  siGit,
  siGithub,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPandas,
  siPostgresql,
  siPython,
  siReact,
  siSqlite,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import type { Tool } from "@/lib/site";

export const toolIcons: Record<Tool, SimpleIcon> = {
  Python: siPython,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  React: siReact,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  "Tailwind CSS": siTailwindcss,
  PostgreSQL: siPostgresql,
  SQLite: siSqlite,
  Pandas: siPandas,
  "Three.js": siThreedotjs,
  Git: siGit,
  GitHub: siGithub,
  Vercel: siVercel,
  Figma: siFigma,
};

/** Brand colour, unless it's too dark to read on the night background — then cream. */
function tint(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.28 ? "var(--cream)" : `#${hex}`;
}

export function ToolIcon({ tool, className = "" }: { tool: Tool; className?: string }) {
  const icon = toolIcons[tool];
  return (
    <svg viewBox="0 0 24 24" className={className} fill={tint(icon.hex)} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
