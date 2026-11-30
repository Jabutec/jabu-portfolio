import { profile } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="dark border-t border-[var(--line)]">
      <div className="wrap flex flex-col items-start justify-between gap-4 py-8 text-sm text-[var(--soft)] sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {profile.name} · Kira says bye 👋
        </p>
        <a href="#top" className="font-semibold text-cream transition-colors hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
