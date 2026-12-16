import { generated } from "./content.generated";
import { toQuestions } from "./quiz";

export type OrderStep = {
  kind: "order";
  prompt: string;
  items: { id: string; label: string }[];
  why: string;
  source: string;
};
export type ChoiceStep = {
  kind: "choice";
  prompt: string;
  options: { id: string; label: string }[];
  answer: string;
  why: string;
  source: string;
};
export type SwipeCard = {
  id: string;
  text: string;
  truth: boolean;
  why: string;
  source: string;
};
export type SwipeStep = {
  kind: "swipe";
  cards: SwipeCard[];
};
export type MatchStep = {
  kind: "match";
  how: string;
  pairs: { id: string; left: string; right: string; why: string; source: string }[];
};
export type MemoryStep = {
  kind: "memory";
  how: string;
  pairs: { id: string; a: string; b: string; why: string; source: string }[];
};
export type SortStep = {
  kind: "sort";
  how: string;
  left: string;
  right: string;
  cards: { id: string; text: string; basket: "left" | "right"; why: string; source: string }[];
};
export type ChatStep = {
  kind: "chat";
  how: string;
  says: string;
  replies: { id: string; text: string; ok: boolean; why: string; source: string }[];
};
export type AssignStep = {
  kind: "assign";
  prompt: string;
  agents: { id: string; label: string; note: string }[];
  tasks: { id: string; label: string; agent: string; why: string; source: string }[];
};
export type PokerStep = {
  kind: "poker";
  prompt: string;
  cards: { id: string; text: string; hold: boolean; why: string; source: string }[];
};
export type Step = OrderStep | ChoiceStep | AssignStep | PokerStep | SwipeStep | MatchStep | MemoryStep | SortStep | ChatStep;
export type Level = {
  id: string;
  title: string;
  sticker: string;
  learn?: {
    icon: string;
    points: string[];
    source: string;
    /** A line from the guest speaker, shown above the cards. */
    coach?: string;
    /** Learn cards: a small tag, a headline, a few plain sentences and where it comes from. */
    cards?: { tag?: string; title: string; body?: string; source?: string }[];
    /** One sentence to remember, shown as the last card. */
    remember?: string;
  };
  limitMs: number;
  steps: Step[];
};
export type Region = {
  id: string;
  title: string;
  when: string;
  who: string;
  /** Job titles as printed in the session decks, same format for every island: "Title, Company". */
  role?: string;
  /** Name shown on the coach line when the talk had a team or two speakers. */
  voice?: string;
  color: string;
  x: number;
  y: number;
  landmark: "rocket" | "robot" | "tower" | "billboard" | "mist";
  flavor: (cleared: number) => string;
  /** What the island is about, and the key words of the session. */
  intro?: string;
  glossary?: { term: string; meaning: string }[];
  levels: Level[];
  locked?: boolean;
};

function buildLevels(id: string): Level[] {
  // 12 seconds for each question the level plays (mini-games expand into one question per row)
  return generated[id].levels.map((level) => ({ ...level, limitMs: toQuestions(level, id).length * 12000 }));
}

export const regions: Region[] = [
  {
    id: "vibe",
    title: "Vibe Coding",
    when: "9 Oct",
    who: "Yibo, Nirvan and Rishabh",
    role: "Workshop team, LaunchLab", // the deck gives first names only, no job titles
    voice: "LaunchLab",
    color: "#B7E4C7",
    x: 20,
    y: 64,
    landmark: "rocket",
    flavor: (n) => `Launch pad ${n}/6`,
    intro: generated.vibe.intro,
    glossary: generated.vibe.glossary,
    levels: buildLevels("vibe"),
  },
  {
    id: "agentic",
    title: "Agentic AI",
    when: "30 Oct",
    who: "Nick Goh",
    role: "CMO, Yellow Pages Singapore", // Nick Goh deck p. 2
    color: "#D9C7F0",
    x: 50,
    y: 30,
    landmark: "robot",
    flavor: (n) => `Chain ${n}/6`,
    intro: generated.agentic.intro,
    glossary: generated.agentic.glossary,
    levels: buildLevels("agentic"),
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    when: "13 Nov",
    who: "Cindy Leong",
    role: "Head of Scaled Agency Growth, APAC, LinkedIn", // Session 5 deck p. 2
    color: "#C5E4F7",
    x: 80,
    y: 64,
    landmark: "tower",
    flavor: (n) =>
      n >= 6 ? "Top Voice" : n >= 3 ? "Industry Expert" : n >= 1 ? "Active" : "Newbie",
    intro: generated.linkedin.intro,
    glossary: generated.linkedin.glossary,
    levels: buildLevels("linkedin"),
  },
  {
    id: "capeio",
    title: "Cape.io",
    when: "20 Nov",
    who: "Vitaliy Nechaev",
    role: "Head of ASEAN, Cape.io", // Cape.io deck p. 1
    color: "#FFCDB2",
    x: 18,
    y: 14,
    landmark: "billboard",
    flavor: (n) => `Campaigns shipped ${n}/6`,
    intro: generated.capeio.intro,
    glossary: generated.capeio.glossary,
    levels: buildLevels("capeio"),
  },
  {
    id: "tiktok",
    title: "TikTok",
    when: "4 Dec",
    who: "Yinren Peh",
    role: "Global Accounts, TikTok",
    color: "#FFB8D8",
    x: 50,
    y: 78,
    landmark: "billboard",
    flavor: (n) => `Videos posted ${n}/6`,
    intro: generated.tiktok.intro,
    glossary: generated.tiktok.glossary,
    levels: buildLevels("tiktok"),
  },
  {
    id: "mcsaatchi",
    title: "M&C Saatchi Performance",
    when: "4 Dec",
    who: "Melissa Yik and Shiva Grover",
    role: "Country Director and Strategy, M&C Saatchi Performance",
    voice: "M&C Saatchi",
    color: "#B9F0D8",
    x: 82,
    y: 78,
    landmark: "robot",
    flavor: (n) => `Pitches won ${n}/6`,
    intro: generated.mcsaatchi.intro,
    glossary: generated.mcsaatchi.glossary,
    levels: buildLevels("mcsaatchi"),
  },
  {
    id: "soon-b",
    title: "Coming soon",
    when: "Later",
    who: "A future guest",
    color: "#D9D4DE",
    x: 50,
    y: 92,
    landmark: "mist",
    flavor: () => "Locked",
    levels: [],
    locked: true,
  },
];

export const playable = regions.filter((r) => !r.locked);

export function findRegion(id: string) {
  return regions.find((r) => r.id === id);
}

export function gradedCount(level: Level) {
  return level.steps.reduce((n, step) => {
    if (step.kind === "order") return n + step.items.length;
    if (step.kind === "choice") return n + 1;
    if (step.kind === "assign") return n + step.tasks.length;
    if (step.kind === "swipe") return n + step.cards.length;
    if (step.kind === "match" || step.kind === "memory") return n + step.pairs.length;
    if (step.kind === "sort") return n + step.cards.length;
    if (step.kind === "chat") return n + 1;
    return n + step.cards.length;
  }, 0);
}
