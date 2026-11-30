// lib/site.ts — single source of truth for portfolio content.
// Edit here; every section reads from this file.

export const profile = {
  name: "Jabulani Mokoena",
  first: "Jabulani",
  role: "Software & Data Developer",
  email: "mokoenajabulani730@gmail.com",
  cv: "/Jabulani_Mokoena_CV.pdf",
};

export type SocialKey = "github" | "linkedin" | "x" | "email";

export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "github", label: "GitHub", href: "https://github.com/Jabutec" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/jabulani-mokoena/" },
  { key: "x", label: "X (Twitter)", href: "https://x.com/Bizar___" },
  { key: "email", label: "Email", href: `mailto:${profile.email}` },
];

export const about = {
  hook: ["Data in.", "Simple tools out."],
  intro: "Hi, I'm Jabulani — I build software for the markets I know best.",
  paragraphs: [
    "I'm a Software and Data Developer building software-as-a-service products for localized markets.",
    "I take messy, complex data problems and turn them into simple, reliable tools that real people actually use.",
  ],
  quip: ["Big data?", "Small, sharp tools."],
  facts: [
    { label: "Studying", value: "BSc IT · North-West University" },
    { label: "Building", value: "Flexure micro-SaaS studio" },
    { label: "Freelance", value: "Web dev for small businesses" },
    { label: "Speaks", value: "English · Sesotho · isiZulu" },
  ],
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  github: string;
  image: string;
};

export const projects: Project[] = [
  {
    name: "Kasi Pitchside",
    tagline: "Sports analytics & data pipeline",
    description:
      "Automated PSL match-data pipeline and graphics engine. An event-driven warehouse that ingests match records, upserts across SQLite and PostgreSQL, and renders goal cards for social feeds.",
    stack: ["Python", "PostgreSQL", "SQLite"],
    github: "https://github.com/Jabutec/kasi-pitchside",
    image:
      "https://images.unsplash.com/photo-1700870748737-c1e533c9e3b4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "ZakaScore",
    tagline: "Localized financial analytics",
    description:
      "Lightweight financial intelligence and credit scoring for micro-merchants — track cash flow, evaluate credit risk and manage merchant metrics with minimal friction.",
    stack: ["Analytics", "Credit scoring", "Web"],
    github: "https://github.com/Jabutec/zakascore",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Homeland Rides",
    tagline: "Intercity transit platform",
    description:
      "Long-distance ride-sharing and transit coordination. A full-stack platform handling booking routes, user data persistence and scalable database schemas.",
    stack: ["Full-stack", "Databases", "Booking"],
    github: "https://github.com/Jabutec/hitchhike",
    image:
      "https://images.unsplash.com/photo-1702134731681-97d4f829b4a6?auto=format&fit=crop&w=1200&q=80",
  },
];

// Tools & languages for the marquee — add or remove freely.
export const tools = [
  "Python",
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "SQLite",
  "SQL",
  "Pandas",
  "Git",
  "GitHub",
  "Vercel",
  "Figma",
];
