// lib/site.ts — single source of truth for portfolio content.
// Edit here; every section and sub-page reads from this file.

export const profile = {
  name: "Jabulani Mokoena",
  first: "Jabulani",
  role: "Software & Data Developer",
  email: "mokoenajabulani730@gmail.com",
  cv: "/Jabulani_Mokoena_CV.pdf",
  // Drop your photo at public/images/jabulani.jpg (portrait, ~4:5). Until then a placeholder shows.
  photo: "/images/jabulani.jpg",
};

export type SocialKey = "github" | "linkedin" | "x" | "email";

export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "github", label: "GitHub", href: "https://github.com/Jabutec" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/jabulani-mokoena/" },
  { key: "x", label: "X (Twitter)", href: "https://x.com/jabu__18" },
  { key: "email", label: "Email", href: `mailto:${profile.email}` },
];

export const about = {
  hook: ["Data in.", "Simple tools out."],
  intro: "Hi, I'm Jabulani — I build software for the markets I know best.",
  paragraphs: [
    "I'm a Software and Data Developer, currently working remotely as a software developer for Jetleads Agency in Sydney, Australia.",
    "On the side I freelance as a web developer, and I build my own products — taking messy, complex problems and turning them into simple, reliable tools that real people actually use.",
  ],
  quip: ["Big data?", "Small, sharp tools."],
  facts: [
    { label: "Contract", value: "Jetleads Agency · Remote (Sydney)" },
    { label: "Education", value: "BSc IT · North-West University" },
    { label: "Freelance", value: "Studiofits · Moment Marketing" },
    { label: "Speaks", value: "English · Sesotho · IsiZulu" },
  ],
};

/* ------------------------------------------------------------------ */
/* Selected work & projects — each entry gets a card on the home page  */
/* and its own page at /work/<slug>.                                    */
/* ------------------------------------------------------------------ */

export type WorkItem = {
  slug: string;
  name: string;
  /** Short label under the name on the card, e.g. "Full-stack application". */
  kind: string;
  category: "Project" | "Experience" | "Freelance";
  role?: string;
  period?: string;
  location?: string;
  status?: string;
  /** One or two sentences — shown at the top of the project page. */
  summary: string;
  /** Longer write-up paragraphs for the project page. */
  body: string[];
  highlights?: { title: string; items: string[] };
  stack?: string[];
  links?: { label: string; href: string }[];
  /** Cover image (URL or /public path). Leave out for a generated cover. */
  image?: string;
};

export const work: WorkItem[] = [
  {
    slug: "zakascore",
    name: "ZakaScore",
    kind: "Full-stack application",
    category: "Project",
    role: "Founder & full-stack developer",
    status: "In development",
    summary:
      "Lightweight financial intelligence and credit scoring for micro-merchants — track cash flow, evaluate credit risk and manage merchant metrics with minimal friction.",
    body: [
      "Informal traders and micro-merchants run real businesses, but most of their financial history lives in notebooks, cash tins and WhatsApp chats — invisible to the lenders and suppliers who could help them grow.",
      "ZakaScore gives those merchants a simple way to record what comes in and what goes out, then turns that record into insight: cash-flow trends, healthy and risky periods, and a credit score built from how the business actually behaves.",
      "It's a full-stack build end to end — the data model, the scoring logic, the API and the interface merchants use day to day.",
    ],
    highlights: {
      title: "What it does",
      items: [
        "Cash-flow tracking designed for low-friction, everyday use.",
        "Credit-risk scoring built from a merchant's own transaction history.",
        "Merchant metrics and dashboards that explain the numbers in plain language.",
      ],
    },
    links: [{ label: "View on GitHub", href: "https://github.com/Jabutec/zakascore" }],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "jetleads-agency",
    name: "Jetleads Agency",
    kind: "Software developer · Remote",
    category: "Experience",
    role: "Software developer",
    location: "Remote · Sydney, Australia",
    status: "Current role",
    summary:
      "I work remotely as a software developer for Jetleads Agency, a Sydney-based agency, on their SEO and AI-assisted content systems.",
    body: [
      "At Jetleads I work across the agency's internal tooling — the systems that audit client websites, understand what each brand is about, and help produce and publish content at scale.",
      "A big part of the role so far has been getting deep into an existing codebase: learning how the architecture fits together, how the repositories are organised, and how the pieces talk to each other before changing them.",
    ],
    highlights: {
      title: "Current exposure includes",
      items: [
        "Understanding existing software architecture and repositories.",
        "SEO auditing and website crawling systems.",
        "AI-assisted content generation workflows.",
        "Website context, keywords and brand voice.",
        "Content review and publishing workflows.",
        "Building AI content tool",
      ],
    },
  },
  {
    slug: "studiofits",
    name: "Studiofits",
    kind: "Freelance web development",
    category: "Freelance",
    role: "Freelance web developer",
    status: "Delivered",
    summary:
      "A website for Studiofits, a newly founded sports apparel brand — built to give the brand a home online from day one.",
    body: [
      "Studiofits is a young sports apparel company. As a new brand, they needed a website that could introduce who they are, show off the product and grow with them.",
      "I designed and built the site, working closely with the founders on look, feel and content.",
    ],
  },
  {
    slug: "moment-marketing-agency",
    name: "Moment Marketing Agency",
    kind: "Freelance web development",
    category: "Freelance",
    role: "Freelance web developer",
    status: "Ongoing",
    summary: "Ongoing freelance web development work with Moment Marketing Agency.",
    body: [
      "I'm currently working with Moment Marketing Agency as a freelance web developer, building and improving web experiences for the agency and its clients.",
    ],
  },
];

export function getWork(slug: string) {
  return work.find((w) => w.slug === slug);
}

/* ------------------------------------------------------------------ */
/* What I'm working on right now — shown on the /about page.           */
/* ------------------------------------------------------------------ */

export const nowBuilding = {
  name: "Piece jobs platform",
  tagline: "Find work nearby. Get help nearby.",
  status: "In progress",
  summary:
    "A website where people can post piece jobs — once-off, short tasks like garden work, moving help, painting or repairs — and where people looking for work can find jobs close to where they are.",
  paragraphs: [
    "A lot of work in our communities already happens this way: someone needs a hand for a day, someone else is ready to work. The problem is finding each other. Today that happens through word of mouth, notice boards and group chats, which means opportunities stay local to whoever happens to see them.",
    "The platform puts those jobs on a map. Anyone can post a piece job with a description, location, date and pay, and job seekers see what's available near them, sorted by distance.",
  ],
  features: [
    { title: "Post a job in minutes", text: "Describe the task, set the pay and location, and it's live." },
    { title: "Location-based discovery", text: "Job seekers see piece jobs closest to them first, with distance shown." },
    { title: "Profiles & reviews", text: "Both sides build a track record, so trust grows with every job done." },
    { title: "Mobile-first and light", text: "Built for phones and patchy data, because that's how most people will use it." },
  ],
};

// Tools & languages for the marquee. `icon` must match a key in components/ToolIcons.tsx.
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
  "Three.js",
  "Git",
  "GitHub",
  "Vercel",
] as const;

export type Tool = (typeof tools)[number];
