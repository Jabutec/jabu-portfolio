// lib/kira.ts — Kira's answers. A small, local intent matcher built from
// the portfolio content: no API key, no network. Add intents to teach her more.

import { profile, projects, tools } from "@/lib/site";

export type KiraReply = { text: string; link?: { label: string; href: string } };

type Intent = { keys: RegExp; reply: () => KiraReply };

const intents: Intent[] = [
  {
    keys: /\b(hi|hello|hey|howzit|sawubona|dumela|yo|sup|morning|afternoon|evening)\b/,
    reply: () => ({
      text: "Hey there! 👋 I'm Kira, Jabulani's robot sidekick. Ask me about his projects, skills, or how to reach him.",
    }),
  },
  {
    keys: /\b(who are you|your name|kira|are you (a )?(robot|ai|bot|real))\b/,
    reply: () => ({
      text: "I'm Kira — a hand-built 3D robot living in this page. I can't browse the web, but I know everything on this portfolio.",
    }),
  },
  {
    keys: /\b(kasi|pitchside|psl|match data|sports analytics)\b/,
    reply: () => projectReply("Kasi Pitchside"),
  },
  {
    keys: /\b(zaka|zakascore|credit|merchant|finance|financial)\b/,
    reply: () => projectReply("ZakaScore"),
  },
  {
    keys: /\b(homeland|rides?|transit|hitchhike|ride.?shar\w*|travel)\b/,
    reply: () => projectReply("Homeland Rides"),
  },
  {
    keys: /\b(projects?|work|portfolio|built|build|case stud\w*|apps?)\b/,
    reply: () => ({
      text: `He's shipped ${projects.length} featured projects: ${projects
        .map((p) => p.name)
        .join(", ")}. Ask me about any of them, or scroll to Selected Work.`,
      link: { label: "See selected work", href: "#work" },
    }),
  },
  {
    keys: /\b(skills?|stack|tools?|tech|languages? (do|does)|program\w*|code|python|typescript|javascript|react|next|sql|postgres)\b/,
    reply: () => ({
      text: `His toolkit includes ${tools.slice(0, 8).join(", ")} and more — the full list scrolls past in the marquee below.`,
      link: { label: "View tools", href: "#tools" },
    }),
  },
  {
    keys: /\b(study|studies|school|university|degree|education|nwu|north.?west|qualif\w*)\b/,
    reply: () => ({
      text: "He's studying a BSc in Information Technology at North-West University.",
    }),
  },
  {
    keys: /\b(flexure|studio|saas|startup|company)\b/,
    reply: () => ({
      text: "Flexure is his independent micro-SaaS studio — sharp, single-utility tools, from offline inventory systems to automated data engines.",
    }),
  },
  {
    keys: /\b(freelanc\w*|clients?|website for|small business)\b/,
    reply: () => ({
      text: "Yes! He freelances — designing and building websites for small businesses and setting up their Google Business Profile, WhatsApp Business and socials.",
      link: { label: "Get in touch", href: "#contact" },
    }),
  },
  {
    keys: /\b(hackathon|geekulcha|experience|career)\b/,
    reply: () => ({
      text: "Highlights: freelance web development (ongoing), the 2025 Geekulcha hackathon where he built the backend and an AI assistant, and frontend work on a student learning platform.",
    }),
  },
  {
    keys: /\b(hire|hiring|available|availability|job|role|intern\w*|open to)\b/,
    reply: () => ({
      text: "He's open to opportunities and freelance work. The quickest route is the contact form at the bottom — or grab his CV.",
      link: { label: "Contact Jabulani", href: "#contact" },
    }),
  },
  {
    keys: /\b(cv|resume|résumé)\b/,
    reply: () => ({
      text: "Here's his CV — it opens as a PDF.",
      link: { label: "Open CV", href: profile.cv },
    }),
  },
  {
    keys: /\b(contact|email|reach|message|talk|linkedin|github|twitter|socials?)\b/,
    reply: () => ({
      text: `You can email him at ${profile.email}, or find him on GitHub and LinkedIn. There's a contact form at the bottom too.`,
      link: { label: "Jump to contact", href: "#contact" },
    }),
  },
  {
    keys: /\b(hobb\w*|fun|free time|interests?|photograph\w*|design)\b/,
    reply: () => ({
      text: "Off the keyboard he's into football, graphic design and photography. And more coding, honestly.",
    }),
  },
  {
    keys: /\b(speak|language|sesotho|zulu|isizulu|english)\b/,
    reply: () => ({ text: "He speaks English, Sesotho (native) and conversational isiZulu." }),
  },
  {
    keys: /\b(sudoku|game|play|bored|puzzle)\b/,
    reply: () => ({
      text: "There's a Sudoku board further down the page. Fair warning: Hard mode bites. 🧩",
      link: { label: "Play Sudoku", href: "#play" },
    }),
  },
  {
    keys: /\b(thanks?|thank you|cool|nice|awesome|great|ngiyabonga|kea leboha)\b/,
    reply: () => ({ text: "Anytime! ⚡ Anything else you'd like to know?" }),
  },
  {
    keys: /\b(bye|goodbye|later|cheers)\b/,
    reply: () => ({ text: "Bye for now! Don't forget to say hi to Jabulani on your way out. 👋" }),
  },
];

function projectReply(name: string): KiraReply {
  const p = projects.find((x) => x.name === name)!;
  return {
    text: `${p.name} — ${p.tagline.toLowerCase()}. ${p.description}`,
    link: { label: "View on GitHub", href: p.github },
  };
}

export function askKira(question: string): KiraReply {
  const q = question.toLowerCase().trim();
  if (!q) return { text: "Ask me anything — projects, skills, or how to reach Jabulani." };
  for (const intent of intents) {
    if (intent.keys.test(q)) return intent.reply();
  }
  return {
    text: "Hmm, that one's outside my circuits. 🤖 Try asking about his projects, skills, studies, or how to contact him.",
  };
}

export const suggestions = ["What has he built?", "What's his stack?", "Is he available?", "Contact"];
