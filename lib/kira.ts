// lib/kira.ts — Kira's answers. A small, local intent matcher built from
// the portfolio content: no API key, no network. Add intents to teach her more.

import { getWork, nowBuilding, profile, tools, work } from "@/lib/site";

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
    keys: /\b(zaka|zakascore|credit|merchant|finance|financial)\b/,
    reply: () => workReply("zakascore"),
  },
  {
    keys: /\b(jetleads?|australia|sydney|seo|where does he work|employ\w*)\b/,
    reply: () => workReply("jetleads-agency"),
  },
  {
    keys: /\b(studio ?fits?|apparel|sportswear|clothing)\b/,
    reply: () => workReply("studiofits"),
  },
  {
    keys: /\b(moment|marketing agency)\b/,
    reply: () => workReply("moment-marketing-agency"),
  },
  {
    keys: /\b(piece ?jobs?|working on|side project)\b/,
    reply: () => ({
      text: `Right now he's building a ${nowBuilding.name.toLowerCase()}: ${nowBuilding.summary}`,
      link: { label: "Read about it", href: "/about#now" },
    }),
  },
  {
    keys: /\b(projects?|work|portfolio|built|build|case stud\w*|apps?)\b/,
    reply: () => ({
      text: `Here's his selected work: ${work
        .map((w) => `${w.name} (${w.kind.toLowerCase()})`)
        .join(", ")}. Ask me about any of them!`,
      link: { label: "See selected work", href: "/#work" },
    }),
  },
  {
    keys: /\b(skills?|stack|tools?|tech|languages? (do|does)|program\w*|code|python|typescript|javascript|react|next|sql|postgres)\b/,
    reply: () => ({
      text: `His toolkit includes ${tools.slice(0, 8).join(", ")} and more — the logos scroll past in the marquee below.`,
      link: { label: "View tools", href: "/#tools" },
    }),
  },
  {
    keys: /\b(study|studies|school|university|degree|education|nwu|north.?west|qualif\w*)\b/,
    reply: () => ({
      text: "He's studying a BSc in Information Technology at North-West University.",
    }),
  },
  {
    keys: /\b(freelanc\w*|clients?|website for|small business)\b/,
    reply: () => ({
      text: "Yes! He freelances as a web developer — he built a site for Studiofits, a new sports apparel brand, and is currently working with Moment Marketing Agency.",
      link: { label: "Get in touch", href: "/#contact" },
    }),
  },
  {
    keys: /\b(hackathon|geekulcha|experience|career|job)\b/,
    reply: () => ({
      text: "He works remotely as a software developer for Jetleads Agency in Sydney, freelances as a web developer (Studiofits, Moment Marketing Agency), and built the backend and an AI assistant at the 2025 Geekulcha hackathon.",
      link: { label: "Read his experience", href: "/about#experience" },
    }),
  },
  {
    keys: /\b(hire|hiring|available|availability|role|intern\w*|open to)\b/,
    reply: () => ({
      text: "He's open to opportunities and freelance work. The quickest route is the contact form at the bottom — or grab his CV.",
      link: { label: "Contact Jabulani", href: "/#contact" },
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
      link: { label: "Jump to contact", href: "/#contact" },
    }),
  },
  {
    keys: /\b(about him|about jabu\w*|who is he|tell me about)\b/,
    reply: () => ({
      text: "He's a Software & Data Developer studying at North-West University, working remotely for Jetleads Agency and freelancing on the side.",
      link: { label: "More about him", href: "/about" },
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
      link: { label: "Play Sudoku", href: "/#play" },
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

function workReply(slug: string): KiraReply {
  const w = getWork(slug)!;
  return {
    text: `${w.name} — ${w.kind.toLowerCase()}. ${w.summary}`,
    link: { label: `More on ${w.name}`, href: `/work/${w.slug}` },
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

export const suggestions = ["What has he built?", "Where does he work?", "What's he working on?", "Contact"];
