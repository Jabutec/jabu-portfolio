import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import AboutTabs from "@/components/AboutTabs";
import Footer from "@/components/Footer";
import { profile } from "@/lib/site";

export const metadata: Metadata = {
  title: `About — ${profile.name}`,
  description: `${profile.name}: introduction, experience, projects and what he's building right now.`,
};

export default function AboutPage() {
  return (
    <main id="top" className="min-h-screen">
      <Nav />
      <section className="light min-h-[100svh] pb-[clamp(80px,10vw,140px)] pt-[clamp(110px,12vw,160px)]">
        <div className="wrap">
          <Link href="/" className="text-sm font-semibold text-[var(--soft)] transition-colors hover:text-accent-deep">
            ← Back home
          </Link>
          <h1 className="section-title mt-4">About me</h1>
          <div className="mt-6">
            <AboutTabs />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
