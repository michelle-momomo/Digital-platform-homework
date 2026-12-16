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
    /** Longer cards: a headline and two or three plain sentences. */
    cards?: { title: string; body: string }[];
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
  /** Speaker names and job titles as printed in the session decks. */
  role?: string;
  color: string;
  x: number;
  y: number;
  landmark: "rocket" | "robot" | "tower" | "billboard" | "mist";
  flavor: (cleared: number) => string;
  levels: Level[];
  locked?: boolean;
};

const note = "Class notes, 13 Nov";
const note4 = "Class notes, 4 Dec";
const pick = (prompt: string, opts: [string, string, string], right: 0 | 1 | 2, why: string): ChoiceStep => ({
  kind: "choice",
  prompt,
  options: opts.map((label, i) => ({ id: "abc"[i], label })),
  answer: "abc"[right],
  why,
  source: note4,
});
type Cards = [string, string][];
const lvl = (
  id: string,
  title: string,
  sticker: string,
  icon: string,
  coach: string,
  cards: Cards,
  remember: string,
  steps: ChoiceStep[],
): Level => ({
  id,
  title,
  sticker,
  limitMs: steps.length * 12000,
  learn: {
    icon,
    points: cards.map((c) => c[0]),
    source: note4,
    coach,
    cards: cards.map(([t, body]) => ({ title: t, body })),
    remember,
  },
  steps,
});

export const regions: Region[] = [
  {
    id: "vibe",
    title: "Vibe Coding",
    when: "9 Oct",
    who: "LaunchLab",
    role: "Yibo, Nirvan and Rishabh", // lecture deck p. 31 (first names only in the deck)
    color: "#B7E4C7",
    x: 20,
    y: 64,
    landmark: "rocket",
    flavor: (n) => `Launch pad ${n}/6`,
    levels: [
      {
        id: "pipeline",
        title: "Sketch, then ship",
        sticker: "Design, build, push, then host.",
        limitMs: 40000,
        steps: [
          {
            kind: "choice",
            prompt: "An idea wants to become a live site.",
            options: [
              { id: "right", label: "Design, then build, push, and host" },
              { id: "host", label: "Host it before you design" },
              { id: "push", label: "Push the code before you build" },
            ],
            answer: "right",
            why: "Design the look, build it, push the code, then connect hosting.",
            source: "Lecture pp. 4, 7, 20, 21",
          },
        ],
      },
      {
        id: "tools",
        title: "Who does this job?",
        sticker: "Each tool has one job.",
        limitMs: 50000,
        steps: [
          {
            kind: "assign",
            prompt: "Drag or tap each job onto the tool that does it.",
            agents: [
              { id: "github", label: "GitHub", note: "Files and history" },
              { id: "vercel", label: "Vercel", note: "Build and host" },
              { id: "claude", label: "Claude Code", note: "Build and debug" },
              { id: "supabase", label: "Supabase", note: "Auth and data" },
            ],
            tasks: [
              {
                id: "store",
                label: "Store the code and its history",
                agent: "github",
                why: "A repository keeps the files and the history together.",
                source: "Lecture pp. 14, 15",
              },
              {
                id: "host",
                label: "Deploy and host the site",
                agent: "vercel",
                why: "Vercel builds and hosts the project from the repository.",
                source: "Lecture pp. 19, 21",
              },
              {
                id: "debug",
                label: "Build and debug the project",
                agent: "claude",
                why: "Claude Code can read the codebase, run commands, and debug.",
                source: "Lecture pp. 8, 11",
              },
              {
                id: "auth",
                label: "Add login and a database",
                agent: "supabase",
                why: "Supabase supplies authentication and a database.",
                source: "Lecture p. 28",
              },
            ],
          },
        ],
      },
      {
        id: "files",
        title: "Which file?",
        sticker: "Words, colour, and clicks live in different files.",
        limitMs: 40000,
        steps: [
          {
            kind: "assign",
            prompt: "A plain HTML site. Open the file that owns the change.",
            agents: [
              { id: "html", label: "index.html", note: "Words" },
              { id: "css", label: "styles.css", note: "Look" },
              { id: "js", label: "script.js", note: "Clicks" },
            ],
            tasks: [
              {
                id: "text",
                label: "Change the button text",
                agent: "html",
                why: "HTML holds the words people read.",
                source: "Lecture p. 24",
              },
              {
                id: "color",
                label: "Change the button colour",
                agent: "css",
                why: "CSS controls colour, type, and layout.",
                source: "Lecture p. 24",
              },
              {
                id: "click",
                label: "Make the button react to a click",
                agent: "js",
                why: "JavaScript adds the behaviour.",
                source: "Lecture p. 24",
              },
            ],
          },
        ],
      },
      {
        id: "push",
        title: "It never left the laptop",
        sticker: "A commit is local until you push.",
        limitMs: 25000,
        steps: [
          {
            kind: "choice",
            prompt: "You committed. GitHub still shows the old files.",
            options: [
              { id: "push", label: "Push the commits" },
              { id: "again", label: "Commit the same files again" },
              { id: "vercel", label: "Reconnect Vercel first" },
            ],
            answer: "push",
            why: "A commit is a local snapshot. A push sends it to GitHub.",
            source: "Lecture pp. 15, 18",
          },
        ],
      },
      {
        id: "live",
        title: "Make it live",
        sticker: "GitHub stores code. Vercel hosts the site.",
        limitMs: 25000,
        steps: [
          {
            kind: "choice",
            prompt: "The code is on GitHub. No host is connected.",
            options: [
              { id: "public", label: "Make the repo public" },
              { id: "push", label: "Keep pushing until a site appears" },
              { id: "vercel", label: "Connect the repo to Vercel and deploy" },
            ],
            answer: "vercel",
            why: "Visible source is not hosting. Vercel builds and hosts the site.",
            source: "Lecture pp. 19, 21",
          },
        ],
      },
      {
        id: "boss",
        title: "Launch day",
        sticker: "Review, accounts, then the same four-step ship.",
        limitMs: 70000,
        steps: [
          {
            kind: "choice",
            prompt: "A teammate should review the branch before it joins main.",
            options: [
              { id: "merge", label: "Merge straight into main" },
              { id: "pr", label: "Open a pull request" },
              { id: "clone", label: "Clone the repo again" },
            ],
            answer: "pr",
            why: "A pull request is the review before the merge.",
            source: "Lecture pp. 15, 18",
          },
          {
            kind: "choice",
            prompt: "Students need accounts and progress that follow them to another device.",
            options: [
              { id: "back", label: "Auth and a database, such as Supabase" },
              { id: "css", label: "A login button styled in CSS" },
              { id: "local", label: "Save it only in this browser" },
            ],
            answer: "back",
            why: "Auth identifies them. A database keeps progress for the next device.",
            source: "Lecture pp. 26, 27, 28",
          },
          {
            kind: "order",
            prompt: "Boss check. Ship the site in the right order.",
            items: [
              { id: "design", label: "Design" },
              { id: "build", label: "Build" },
              { id: "push", label: "Push" },
              { id: "host", label: "Host" },
            ],
            why: "Same path: design, build, push, host.",
            source: "Lecture pp. 4, 7, 20, 21",
          },
        ],
      },
    ],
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
    levels: [
      {
        id: "writer",
        title: "Hire the Brief Writer",
        sticker: "The brief is drafted before anyone else touches it.",
        learn: {
          icon: "✎",
          source: "Nick Goh deck pp. 4, 6",
          points: ["Brief Writer drafts the brief", "Include goal, audience, budget, timing", "The buyer only negotiates placements"],
        },
        limitMs: 40000,
        steps: [
          {
            kind: "swipe",
            cards: [
              { id: "draft", text: "The Brief Writer drafts the brief.", truth: true, why: "The Brief Writer drafts the brief. The buyer only negotiates placements.", source: "Nick Goh deck pp. 4, 6" },
              { id: "buyer-drafts", text: "The buyer drafts the brief.", truth: false, why: "The buyer only negotiates placements.", source: "Nick Goh deck pp. 4, 6" },
              { id: "needs", text: "The brief needs the goal, audience, budget, and timing.", truth: true, why: "Those are the inputs the Brief Writer needs.", source: "Nick Goh deck p. 4" },
              { id: "buyer-seat", text: "The buyer is a seat in this handoff.", truth: false, why: "The buyer only negotiates placements. That role is not one of the six seats.", source: "Nick Goh deck pp. 4, 6" },
              { id: "buyer-job", text: "The buyer negotiates placements.", truth: true, why: "The buyer only negotiates placements.", source: "Nick Goh deck pp. 4, 6" },
            ],
          },
        ],
      },
      {
        id: "validator",
        title: "Fresh eyes",
        sticker: "A new chat checks the brief.",
        learn: {
          icon: "👀",
          source: "Nick Goh deck pp. 4, 6",
          points: ["Validator is a fresh chat", "Checks objective, audience, message, metric", "The Analyst is not on this chain"],
        },
        limitMs: 45000,
        steps: [
          {
            kind: "match",
            how: "Tap one on the left, then its match.",
            pairs: [
              { id: "fresh", left: "Brief Validator", right: "A fresh chat", why: "The validator is a new chat with fresh eyes.", source: "Nick Goh deck pp. 4, 6" },
              { id: "checks", left: "The checklist", right: "Objective, audience, message, metric", why: "That checklist is the validator’s job.", source: "Nick Goh deck p. 4" },
              { id: "analyst", left: "The Analyst", right: "Not on this chain", why: "The Analyst is not on this chain.", source: "Nick Goh deck pp. 4, 6" },
            ],
          },
        ],
      },
      {
        id: "strategist",
        title: "The Big Idea",
        sticker: "Strategy starts after the brief is valid.",
        learn: {
          icon: "✦",
          source: "Nick Goh deck pp. 4, 6",
          points: ["Strategist digests the valid brief", "Then writes the Big Idea"],
        },
        limitMs: 40000,
        steps: [
          {
            kind: "memory",
            how: "Flip two cards that go together.",
            pairs: [
              { id: "role", a: "Strategist", b: "Writes the Big Idea", why: "The strategist digests the valid brief and writes the Big Idea.", source: "Nick Goh deck pp. 4, 6" },
              { id: "order", a: "Valid brief", b: "Comes before the idea", why: "The strategist digests the valid brief and writes the Big Idea.", source: "Nick Goh deck pp. 4, 6" },
            ],
          },
        ],
      },
      {
        id: "you",
        title: "You approve",
        sticker: "A person saves the brief before production.",
        learn: {
          icon: "✓",
          source: "Nick Goh deck p. 6",
          points: ["Seat four is you", "AI can draft. You decide.", "You save it to the knowledge base"],
        },
        limitMs: 35000,
        steps: [
          {
            kind: "sort",
            how: "Tap the basket this card belongs in.",
            left: "AI does it",
            right: "You do it",
            cards: [
              { id: "draft", text: "Draft the brief", basket: "left", why: "AI can draft. You decide.", source: "Nick Goh deck p. 6" },
              { id: "approve", text: "Approve the brief", basket: "right", why: "Seat four is you. AI can draft. You decide.", source: "Nick Goh deck p. 6" },
              { id: "save", text: "Save it to the knowledge base", basket: "right", why: "You approve it and save it to the knowledge base.", source: "Nick Goh deck p. 6" },
              { id: "decide", text: "Decide", basket: "right", why: "AI can draft. You decide.", source: "Nick Goh deck p. 6" },
            ],
          },
        ],
      },
      {
        id: "makers",
        title: "Production desk",
        sticker: "Visuals and channel lines come after your yes.",
        learn: {
          icon: "✿",
          source: "Nick Goh deck pp. 5, 6",
          points: ["Design makes the visuals", "Copy adapts the lines per channel", "They work after your yes"],
        },
        limitMs: 40000,
        steps: [
          {
            kind: "chat",
            how: "Tap the reply that fits.",
            says: "The brief is saved. Who makes the work?",
            replies: [
              { id: "makers", text: "Designer and copywriter", ok: true, why: "Design makes the visuals. Copy adapts the lines per channel.", source: "Nick Goh deck pp. 5, 6" },
              { id: "analyst", text: "The Analyst", ok: false, why: "Design makes the visuals. The Analyst is not on this chain.", source: "Nick Goh deck pp. 5, 6" },
              { id: "buyer", text: "The buyer", ok: false, why: "Designer and copywriter make the work after your yes.", source: "Nick Goh deck pp. 5, 6" },
            ],
          },
        ],
      },
      {
        id: "boss",
        title: "The big client",
        sticker: "Six seats. One chain. You are seat four.",
        learn: {
          icon: "★",
          source: "Nick Goh deck pp. 5, 6",
          points: ["Brief Writer drafts first", "You approve before production", "Reviewer signs off brand voice"],
        },
        limitMs: 80000,
        steps: [
          {
            kind: "swipe",
            cards: [
              { id: "draft", text: "The Brief Writer drafts the brief.", truth: true, why: "Brief Writer drafts. The buyer is not in this chain.", source: "Nick Goh deck p. 6" },
              { id: "buyer", text: "The buyer is in this chain.", truth: false, why: "The buyer is not in this chain.", source: "Nick Goh deck p. 6" },
              { id: "check", text: "The validator checks the brief in a new chat.", truth: true, why: "Validator checks the brief in a new chat.", source: "Nick Goh deck p. 6" },
              { id: "you", text: "You approve before anyone produces the work.", truth: true, why: "You approve before anyone produces the work.", source: "Nick Goh deck p. 6" },
              { id: "sign", text: "The reviewer checks brand voice and signs off.", truth: true, why: "The reviewer checks brand voice and signs off.", source: "Nick Goh deck pp. 5, 6" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    when: "13 Nov",
    who: "Cindy Leong",
    role: "Head of Scaled Agency Development, APAC, LinkedIn", // Session 5 deck p. 28
    color: "#C5E4F7",
    x: 80,
    y: 64,
    landmark: "tower",
    flavor: (n) =>
      n >= 6 ? "Top Voice" : n >= 3 ? "Industry Expert" : n >= 1 ? "Active" : "Newbie",
    levels: [
      {
        id: "headline",
        title: "A headline a model can see",
        sticker: "Say the topic in the heading.",
        learn: {
          icon: "✎",
          source: note,
          points: ["The heading should state the topic", "92% of cited pieces in her study did"],
        },
        limitMs: 25000,
        steps: [
          {
            kind: "chat",
            how: "Tap the reply that fits.",
            says: "Which heading can a model use?",
            replies: [
              { id: "clear", text: "How AI is changing B2B buying decisions", ok: true, why: "She said the heading should state the topic. 92% of cited pieces in her study did.", source: note },
              { id: "vague", text: "The future is here", ok: false, why: "She said the heading should state the topic.", source: note },
              { id: "tease", text: "What you need to know", ok: false, why: "She said the heading should state the topic.", source: note },
            ],
          },
        ],
      },
      {
        id: "names",
        title: "Name it",
        sticker: "Name the company. Name the tool.",
        learn: {
          icon: "🏷",
          source: note,
          points: ["Name the company and the tool", "She cited that in 75% of the cited pieces"],
        },
        limitMs: 25000,
        steps: [
          {
            kind: "sort",
            how: "Tap the basket this line belongs in.",
            left: "Names it",
            right: "Too vague",
            cards: [
              { id: "named", text: "LinkedIn launched a new advertising solution", basket: "left", why: "Name the company and the tool.", source: note },
              { id: "vague", text: "Our company", basket: "right", why: "Name the company and the tool.", source: note },
              { id: "hype", text: "We just changed everything", basket: "right", why: "Name the company and the tool.", source: note },
            ],
          },
        ],
      },
      {
        id: "format",
        title: "Answer the buying question",
        sticker: "Best-of, comparison, or how to choose.",
        learn: {
          icon: "☰",
          source: note,
          points: ["Best-of lists", "Side-by-side comparisons", "How-to-choose guides"],
        },
        limitMs: 25000,
        steps: [
          {
            kind: "memory",
            how: "Flip two cards that go together.",
            pairs: [
              { id: "yes", a: "How to choose", b: "A format she named", why: "She named best-of lists, side-by-side comparisons, and how-to-choose guides.", source: note },
              { id: "no", a: "Hype video", b: "Not a format she named", why: "She named best-of lists, side-by-side comparisons, and how-to-choose guides.", source: note },
            ],
          },
        ],
      },
      {
        id: "week",
        title: "Show up again this week",
        sticker: "Two or three educational posts. No virality required.",
        learn: {
          icon: "↻",
          source: note,
          points: ["2–3 educational posts a week", "You do not need a viral post"],
        },
        limitMs: 25000,
        steps: [
          {
            kind: "choice",
            prompt: "Which one is her plan for posting?",
            options: [
              { id: "plan", label: "2–3 educational posts a week" },
              { id: "viral", label: "One viral slogan, then quiet" },
              { id: "logo", label: "Only a logo post" },
            ],
            answer: "plan",
            why: "She suggested 2–3 educational posts a week. You do not need a viral post.",
            source: note,
          },
        ],
      },
      {
        id: "poker",
        title: "Show the hand",
        sticker: "Hold what she said. Fold the rest.",
        learn: {
          icon: "♥",
          source: note,
          points: ["Short post for people, long article for the model", "No virality required", "About 75% people, about 25% company pages"],
        },
        limitMs: 50000,
        steps: [
          {
            kind: "swipe",
            cards: [
              { id: "two", text: "One topic: a short post for people and a long article for the model.", truth: true, why: "That was her answer for writing to humans and to AI.", source: note },
              { id: "viral", text: "You do not need a viral post to be accepted by an LLM.", truth: true, why: "You do not need virality to be accepted by an LLM.", source: note },
              { id: "people", text: "About 75% of those citations came from individual creators.", truth: true, why: "She cited about 75% from individuals and about 25% from company pages.", source: note },
              { id: "company", text: "Company pages supplied most of those citations.", truth: false, why: "Company pages were the smaller share, about 25%.", source: note },
              { id: "pay", text: "Paying to boost a post makes an LLM cite it.", truth: false, why: "Pay does not earn the citation. Test it organically, then amplify.", source: note },
            ],
          },
        ],
      },
      {
        id: "boss",
        title: "See, think, respond",
        sticker: "If it cannot see the post, it cannot recommend you.",
        learn: {
          icon: "→",
          source: note,
          points: ["See comes first", "Short for people, long for the model", "Pay does not buy the citation"],
        },
        limitMs: 40000,
        steps: [
          {
            kind: "chat",
            how: "Tap the reply that fits.",
            says: "A model never finds the post. What comes first?",
            replies: [
              { id: "see", text: "See", ok: true, why: "See comes first. If a model cannot find the content, it cannot use it.", source: note },
              { id: "think", text: "Think", ok: false, why: "See comes first. If a model cannot find the content, it cannot use it.", source: note },
              { id: "respond", text: "Respond", ok: false, why: "See comes first. If a model cannot find the content, it cannot use it.", source: note },
            ],
          },
        ],
      },
    ],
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
    levels: [
      {
        id: "rules",
        title: "New rules every ten years",
        sticker: "Markets change their rules about every ten years.",
        limitMs: 30000,
        learn: {
          icon: "⟳",
          source: "Cape.io deck pp. 6, 13",
          points: ["New market rules every 10 years", "5 years = 5 jobs = 5x salary"],
        },
        steps: [
          {
            kind: "choice",
            prompt: "How often does he say the market rules change?",
            options: [
              { id: "ten", label: "About every 10 years" },
              { id: "one", label: "Every year" },
              { id: "never", label: "They never really change" },
            ],
            answer: "ten",
            why: "His slide says: New Market Rules Every 10 Years.",
            source: "Cape.io deck p. 13",
          },
          {
            kind: "choice",
            prompt: "On his slide, 5 years and 5 jobs led to what?",
            options: [
              { id: "salary", label: "5x the salary" },
              { id: "titles", label: "5 promotions in one company" },
              { id: "cities", label: "5 new countries" },
            ],
            answer: "salary",
            why: "The slide reads: 5 years = 5 jobs = 5x times salary.",
            source: "Cape.io deck pp. 6, 13",
          },
        ],
      },
      {
        id: "asia",
        title: "Young? Be in Asia",
        sticker: "When you are young, be in Asia.",
        limitMs: 30000,
        learn: {
          icon: "✈",
          source: "Cape.io deck pp. 14-16",
          points: ["When you are young, you need to be in Asia", "Staying in Singapore depends on salary: 7,010-11,014 SGD a month at 25"],
        },
        steps: [
          {
            kind: "choice",
            prompt: "Where does he say young people need to be?",
            options: [
              { id: "asia", label: "In Asia" },
              { id: "home", label: "In their home country" },
              { id: "hq", label: "At a head office in Europe" },
            ],
            answer: "asia",
            why: "His slide: When you are Young, you Need to be in Asia.",
            source: "Cape.io deck pp. 15, 16",
          },
          {
            kind: "choice",
            prompt: "His Singapore slide gives what monthly salary range for a 25-year-old?",
            options: [
              { id: "right", label: "7,010-11,014 SGD" },
              { id: "low", label: "3,000-4,500 SGD" },
              { id: "high", label: "20,000-25,000 SGD" },
            ],
            answer: "right",
            why: "The table's age-25 row: 7,010 SGD for 10 points and 11,014 SGD for 20 points.",
            source: "Cape.io deck p. 14",
          },
        ],
      },
      {
        id: "cash",
        title: "Cash takes a year",
        sticker: "First contact to cash: about 12 months.",
        limitMs: 30000,
        learn: {
          icon: "$",
          source: "Cape.io deck p. 17",
          points: ["First contact: June 2027", "PO for 100,000$: January 2028", "Invoice: March 2028", "Cash in: June 2028"],
        },
        steps: [
          {
            kind: "choice",
            prompt: "In his own-business timeline, how long from first contact to cash in the bank?",
            options: [
              { id: "year", label: "About 12 months" },
              { id: "month", label: "About 1 month" },
              { id: "three", label: "About 3 months" },
            ],
            answer: "year",
            why: "First contact in June 2027, and the 100,000$ arrives in June 2028.",
            source: "Cape.io deck p. 17",
          },
          {
            kind: "choice",
            prompt: "And from sending the invoice to getting paid?",
            options: [
              { id: "three", label: "About 3 months" },
              { id: "now", label: "The same week" },
              { id: "year", label: "About a year" },
            ],
            answer: "three",
            why: "Invoice in March 2028, cash in June 2028.",
            source: "Cape.io deck p. 17",
          },
        ],
      },
      {
        id: "thin",
        title: "Go where it is thin",
        sticker: "Your network follows you from job to job.",
        limitMs: 40000,
        learn: {
          icon: "◎",
          source: "Cape.io deck pp. 10, 18, 19",
          points: ["Go where competition is thin, not where the crowd already is", "Your network is the only asset that follows you from job to job", "AI memes sit above the water; data sits below"],
        },
        steps: [
          {
            kind: "choice",
            prompt: "Where does he tell you to go?",
            options: [
              { id: "thin", label: "Where competition is thin" },
              { id: "crowd", label: "Where the crowd already is" },
              { id: "big", label: "Wherever the biggest brands are" },
            ],
            answer: "thin",
            why: "His slide: Go Where Competition is Thin, Not Where the Crowd Already Is.",
            source: "Cape.io deck p. 18",
          },
          {
            kind: "choice",
            prompt: "Which asset follows you from job to job?",
            options: [
              { id: "network", label: "Your network" },
              { id: "title", label: "Your job title" },
              { id: "tools", label: "Your company's tools" },
            ],
            answer: "network",
            why: "His slide: Your Network is the only Asset That Follows you from job to Job.",
            source: "Cape.io deck p. 19",
          },
          {
            kind: "choice",
            prompt: "On his iceberg, what sits under the water?",
            options: [
              { id: "data", label: "Data" },
              { id: "memes", label: "AI memes" },
              { id: "ads", label: "Ad budgets" },
            ],
            answer: "data",
            why: "AI memes are the visible tip; data is the bigger part under the water.",
            source: "Cape.io deck p. 10",
          },
        ],
      },
      {
        id: "iceberg",
        title: "More than the key visual",
        sticker: "The key visual is only the tip of the iceberg.",
        limitMs: 40000,
        learn: {
          icon: "▲",
          source: "Cape.io deck pp. 22, 23",
          points: ["Above the water: the key visual", "Below: plan, template, personalise, publish, monitor", "Vendor claim: -70% manual work, +30% ad effectiveness"],
        },
        steps: [
          {
            kind: "choice",
            prompt: "On the Cape.io iceberg, what is the only part above the water?",
            options: [
              { id: "kv", label: "The key visual" },
              { id: "publish", label: "Publishing to every platform" },
              { id: "monitor", label: "Monitoring the metrics" },
            ],
            answer: "kv",
            why: "The key visual is the tip. Planning, templates, personalised offers, publishing and monitoring sit below.",
            source: "Cape.io deck p. 22",
          },
          {
            kind: "choice",
            prompt: "The deck claims automation cuts what by 70%?",
            options: [
              { id: "manual", label: "Manual work in ad production" },
              { id: "spend", label: "Media spend" },
              { id: "team", label: "The size of the design team" },
            ],
            answer: "manual",
            why: "-70% manual work in ad production. It is Cape.io's own claim; the deck gives no source.",
            source: "Cape.io deck p. 23",
          },
          {
            kind: "choice",
            prompt: "And what goes up by 30%?",
            options: [
              { id: "effect", label: "Ad effectiveness" },
              { id: "budget", label: "Ad budget" },
              { id: "formats", label: "Number of ad formats" },
            ],
            answer: "effect",
            why: "+30% ad effectiveness, from a stronger creative focus. Also Cape.io's own claim.",
            source: "Cape.io deck p. 23",
          },
        ],
      },
      {
        id: "feed",
        title: "Ads that update themselves",
        sticker: "Feed-powered ads stay current on their own.",
        limitMs: 50000,
        learn: {
          icon: "↻",
          source: "Cape.io deck pp. 26, 27, 30",
          points: ["Live price, stock and location data feed the ads", "Versions: offer, product, brand theme, localisation", "Internship 2027: send a one-slide ASEAN GTM"],
        },
        steps: [
          {
            kind: "choice",
            prompt: "Day 4: the price drops from €149 to €119. What happens to the ad?",
            options: [
              { id: "auto", label: "It updates by itself" },
              { id: "wait", label: "It waits for a designer" },
              { id: "stop", label: "It stops running" },
            ],
            answer: "auto",
            why: "With feed-powered creative, the ad picks up the new price on its own.",
            source: "Cape.io deck p. 26",
          },
          {
            kind: "choice",
            prompt: "Day 12: stock falls to the set floor. What happens?",
            options: [
              { id: "pause", label: "The ad pauses, then comes back after restock" },
              { id: "keep", label: "The ad keeps running" },
              { id: "delete", label: "The campaign is deleted" },
            ],
            answer: "pause",
            why: "When stock reaches the preset minimum the ad pauses, and it resumes once stock is back.",
            source: "Cape.io deck p. 26",
          },
          {
            kind: "choice",
            prompt: "Changing the language and local store details is which kind of version?",
            options: [
              { id: "local", label: "Localisation" },
              { id: "theme", label: "Brand theme" },
              { id: "offer", label: "Offer update" },
            ],
            answer: "local",
            why: "Localisation covers language, local promotions and franchise or store details.",
            source: "Cape.io deck p. 27",
          },
          {
            kind: "choice",
            prompt: "For the Cape.io Internship 2027, what does he ask you to send?",
            options: [
              { id: "gtm", label: "A one-slide ASEAN go-to-market plan" },
              { id: "cv", label: "A ten-page CV" },
              { id: "video", label: "A video pitch" },
            ],
            answer: "gtm",
            why: "His last slide: Drop me your GTM vision. One slide ASEAN GTM.",
            source: "Cape.io deck p. 30",
          },
        ],
      },
    ],
  },
  {
    id: "tiktok",
    title: "TikTok",
    when: "4 Dec",
    who: "Anna",
    role: "Global Accounts, TikTok", // she introduced herself this way in class
    color: "#FFB8D8",
    x: 50,
    y: 78,
    landmark: "billboard",
    flavor: (n) => `Videos posted ${n}/6`,
    levels: [
      lvl("funnel", "One seamless funnel", "Be seen, be loved, be bought.", "▶",
        "Welcome to TikTok! Your mission: help a new snack brand launch. First, learn how we think about the whole funnel.",
        [
          ["One app, the whole funnel", "Brands used to use one platform to build the brand and another to sell. Anna says TikTok covers the top (be seen), the middle (be loved) and the bottom (be bought) in one flow."],
          ["Why one flow helps", "Because it all happens in one place, the platform sees what people watch and buy. That helps it find similar people and show better content."],
          ["The mission", "TikTok's mission is to inspire creativity and bring joy. It guides the features the team builds."],
          ["Not only dancing", "Years ago it was music, dance and lip-sync. Now there are communities for parents, beauty, home cleaning, tech and finance. Even cleaning videos work, through satisfying results."],
        ],
        "TikTok can be seen, loved and bought, all in one app.",
        [
          pick("What can TikTok do across the funnel, she says?", ["Only build awareness at the top", "Build the brand, build brand love and drive sales", "Only drive sales at the bottom"], 1, "She described brand building, brand love and sales all in one seamless flow."),
          pick("Which mission line did she share?", ["Inspire creativity and bring joy", "Sell the most ads in the world", "Connect every phone to a shop"], 0, "The mission is to inspire creativity and bring joy."),
          pick("What was TikTok mostly known for years ago, she says?", ["News videos", "Online shopping", "Music, dance and lip-sync"], 2, "Early on it was music, dance, lip-sync and challenges. Now it has many more communities."),
          pick("Why does one flow help the platform?", ["It can see what people watch and buy", "It makes every video shorter", "It removes all ads"], 0, "Seeing both watching and buying helps it find similar people and improve what it shows."),
        ]),
      lvl("mix", "The 70 / 30 mix", "About 70/30, either way round.", "%",
        "Your snack brand needs videos. Who should make them, the brand or creators? Let's look at the mix.",
        [
          ["Two kinds of content", "Brand content is made by the brand: official, consistent and clear. Creator content is made by creators: real, relatable and close to the audience."],
          ["The 70/30 rule of thumb", "Research with brands such as Unilever found about 70/30, and it can go either way round. If either kind drops below 30%, it may stop working as well. It is a rough guide, not a formula."],
          ["More creator content", "Lean on creators when you want people to consider and try the product."],
          ["More brand content", "Lean on brand content to introduce a product for the first time, or to use an established brand's credibility."],
        ],
        "About 70/30, and keep both kinds above 30%.",
        [
          pick("What mix of brand and creator content did she mention?", ["50/50, always", "About 70/30, either way round", "All creator content"], 1, "She said research found about 70/30, and it can flip depending on the goal."),
          pick("When should a brand use more creator content?", ["To introduce a new product for the first time", "To cut the media budget", "To push consideration and trial"], 2, "More creator content helps when the goal is consideration and trial."),
          pick("What can happen if either kind falls below 30%?", ["The ad is blocked", "It may not work as well", "Costs double"], 1, "She said it may no longer be as effective."),
          pick("A brand launches a brand-new product. Which content should lead?", ["Creator content", "Brand content", "Neither"], 1, "To introduce a product for the first time, brand content can lead."),
        ]),
      lvl("creators", "Who does what", "Stars bring reach. Big creators act like brands.", "★",
        "Time to pick your cast! Not every creator is the same. Let's see who fits which job.",
        [
          ["Celebrities", "They bring reach and mass appeal, a volume-driving mechanism. They need to match the language and community, and their reputation makes people expect careful endorsements."],
          ["Big, established creators", "They act like small brands. They may help design packaging or flavours, and they dislike rigid briefs because they protect their own community."],
          ["Smaller creators", "With a few thousand followers they may need a clearer brief: brand colours, required lines and a review."],
          ["Why people trust creators", "Community creators feel like people like me. Fans watched them grow up, and want to know the creator really likes the product, not only the money."],
        ],
        "Stars give reach. Big creators co-create. Small creators need a clear brief.",
        [
          pick("What do celebrities mainly bring, she says?", ["Reach and mass appeal", "Deep product knowledge", "Cheap content"], 0, "She called celebrities a volume-driving mechanism: reach and mass appeal."),
          pick("Which creators may need brand colours and required lines in the brief?", ["Big established creators", "Celebrities", "Smaller creators"], 2, "Smaller creators may need a more specific brief; big creators dislike rigid ones."),
          pick("Which creators may help design packaging or flavours?", ["Smaller creators", "Big established creators", "Nobody"], 1, "Big creators act like small brands and can co-create products."),
          pick("Why do fans trust community creators?", ["They are always famous", "They never get paid", "They feel like people like me"], 2, "Fans see them as people like them, and watched them grow."),
        ]),
      lvl("ads", "Ad products", "TopView is first. Pulse sits beside a topic.", "◎",
        "The snack brand is ready to advertise. Let's open the toolbox of TikTok ad products.",
        [
          ["TopView", "The first ad you see when you open the app. It is costly per view, so it suits special moments."],
          ["Top Feed", "The first ad you see after watching some natural videos."],
          ["Pulse", "Your content sits beside chosen categories. Uber Eats picked football during the World Cup, so people watching at home would think of ordering food."],
          ["Branded Mission", "The brand sends one brief to many creators, picks the best videos and pays to spread them."],
          ["Branded Effect", "A fun, branded filter that people can play with."],
        ],
        "TopView is first. Pulse is beside a topic. Mission is many creators. Effect is a filter.",
        [
          pick("Which ad is the first one you see when you open the app?", ["Pulse", "TopView", "Branded Effect"], 1, "TopView is the first thing people see when they open the app."),
          pick("Uber Eats chose football content during the World Cup. Which product?", ["Pulse", "TopView", "Branded Mission"], 0, "Pulse places your content beside the categories you choose."),
          pick("Which product sends one brief to many creators?", ["Branded Effect", "Top Feed", "Branded Mission"], 2, "In a Mission, the brand sends one brief and picks the best videos."),
          pick("Which one is a fun branded filter?", ["Branded Effect", "Pulse", "TopView"], 0, "Branded Effect is the interactive filter."),
        ]),
      lvl("shop", "TikTok Shop", "Buy in the same app. Back one hero product.", "$",
        "People love your videos. Now let them buy! Here is how selling works on TikTok.",
        [
          ["Shop in the same app", "People watch, get interested and buy without leaving the app. That is less friction, and it gives the platform more signals to improve recommendations."],
          ["Live selling", "LIVE shows with hot products and deals spark impulse buys and new customers. Even motorbikes are sold, and dealers show cars live from the showroom."],
          ["The hero product", "Put your effort behind one star product. Hits usually last about 3 to 6 months, so keep new flavours and products coming. Then bundle and cross-sell."],
          ["Mind the other shops", "A 48-pack of cola might sell, but delivery is costly and it can take sales from local shops. Better: exclusive items, new occasions and trending flavours."],
        ],
        "One hero product, and fresh news every few months.",
        [
          pick("Why is buying inside the app easy, she says?", ["Prices are always lower", "It is very frictionless in the same app", "Shipping is always free"], 1, "Buying in the same app is very frictionless compared with leaving for another site."),
          pick("How long does a hit product usually last?", ["About 3 days", "More than 3 years", "About 3 to 6 months"], 2, "She said hits usually last three to six months, so brands need new products."),
          pick("What is a brand's single star product called?", ["Halo", "Hero SKU", "Bundle"], 1, "Brands focus on a Hero SKU to build demand and shop traffic."),
          pick("Why can a 48-pack of cola be a bad idea?", ["Delivery is costly and it can take sales from local shops", "People dislike cola", "Live shows are banned"], 0, "She warned about delivery costs and taking sales from mom-and-pop stores."),
        ]),
      lvl("ai", "AI on TikTok", "AI is a starting point, not the ending point.", "✦",
        "Last stop: AI. It can speed up your snack campaign, but only if people stay in charge.",
        [
          ["More, better, faster", "Brands want more content, faster, but not careless AI slop that hurts the brand."],
          ["A starting point", "AI can suggest trends, hooks, scripts and hashtags. Creators still add their own touch. AI is a starting point, not an ending point."],
          ["Label AI", "She says content made with TikTok's own tools is watermarked, and creators are asked to label AI content too."],
          ["Will AI content spread?", "A new video is first shown to a small sample, then spreads based on how people react. Low-effort AI content does badly, while fun, high-effort AI content can do well."],
          ["Brand limits", "Some skincare brands would not generate AI skin, because it ties to trust. AI backgrounds and suitable product images can be fine."],
        ],
        "AI starts the work. People decide and check.",
        [
          pick("How should creators treat AI-suggested hooks and scripts?", ["Publish them as they are", "As a starting point, not an ending point", "Avoid them completely"], 1, "She called AI a starting point, not an ending point."),
          pick("Which AI use would some skincare brands refuse?", ["AI backgrounds", "AI product ideas", "AI-generated skin"], 2, "Skin results tie directly to trust, so they would not generate AI skin."),
          pick("How is a new video first shown?", ["To everyone at once", "To a small sample of people", "Only to followers"], 1, "It goes to a small sample first, then spreads by response."),
          pick("Which kind of AI content does badly?", ["Low-effort AI content", "Fun, high-effort AI content", "Labelled content"], 0, "Low-effort AI content performs badly because people do not respond."),
        ]),
    ],
  },
  {
    id: "mcsaatchi",
    title: "M&C Saatchi Performance",
    when: "4 Dec",
    who: "Melissa and a colleague",
    role: "M&C Saatchi Performance, Singapore",
    color: "#B9F0D8",
    x: 82,
    y: 78,
    landmark: "robot",
    flavor: (n) => `Pitches won ${n}/6`,
    levels: [
      lvl("slop", "Avoid AI slop", "Different models, same answers.", "≈",
        "Your agency has one week to win a pitch. Rule one: do not sound like everyone else.",
        [
          ["Same question, same answer", "In class, students asked different AI models for a number from 1 to 10, and many got 7. A shape gave a hexagon, a car brand gave Toyota, and the coffee joke came back the same. It was a class demo, not a lab test."],
          ["AI convergence", "Even models that claim to be different can head in the same direction. Lots of AI content online starts to look alike."],
          ["AI slop", "Mass-made, look-alike content with no original idea or real value. Not all AI content is slop."],
          ["The toy experiment", "Researchers asked people to invent a toy, with and without ChatGPT. Without AI, 100 people gave 100 different ideas. With it, only about 6 stood out."],
        ],
        "Different models, same answers. Your job is to add something different.",
        [
          pick("In the class test, which number did most models pick between 1 and 10?", ["3", "7", "10"], 1, "Many models gave 7, which showed how alike their answers are."),
          pick("What does AI convergence mean in her talk?", ["Models get cheaper", "Models stop working", "Models give similar answers"], 2, "Even different models can head in the same direction."),
          pick("What is AI slop?", ["Look-alike content with no original idea", "Any content made with AI", "A slow internet"], 0, "AI slop is mass-made content without originality or real value."),
          pick("In the toy story, what did AI do to ideas across the group?", ["Made them more varied", "Made them more alike", "Made them cheaper"], 1, "Only about 6 stood out, so the group's ideas became more alike."),
        ]),
      lvl("hire", "The hiring story", "Four of seven gave the same answer.", "◆",
        "Here is a true story from Grab about why a different answer wins.",
        [
          ["The GrabMart test", "Grab was hiring a Strategy Manager in Jakarta. Candidates had to make a relaunch plan for GrabMart, its online grocery delivery."],
          ["Seven finalists", "Four of the seven gave the same or similar answers. Two even used almost the same slide. She guessed ChatGPT, and one candidate just changed the colours to Grab green."],
          ["Who got the job", "The person with a different, bold point of view, who was ready to take a risk."],
          ["The lesson", "Do not use the first answer. Question it, improve it and make your own point of view. Do not be different just to be different."],
        ],
        "The first AI answer is everyone's answer.",
        [
          pick("How many of the 7 candidates gave the same or similar answers?", ["2", "4", "7"], 1, "Four of the seven gave the same or similar answers."),
          pick("What helped the person who was hired?", ["The longest slide deck", "Using Grab's green colour", "A bold, different point of view"], 2, "That candidate was right, took a risk and gave a different view."),
          pick("What should you do with the first AI answer?", ["Question it and improve it", "Copy it as it is", "Delete your own idea"], 0, "She said not to take the first answer, but to question and improve it."),
          pick("What was the candidates' task?", ["Design a logo", "A relaunch plan for GrabMart", "Sell Grab cars"], 1, "They made a relaunch strategy for GrabMart."),
        ]),
      lvl("search", "Search is changing", "Search gets more intelligent, personal and agentic.", "⌕",
        "Your client's customers now ask AI before they search. Let's see how search is changing.",
        [
          ["Search is spreading", "People now find and compare brands in Google Search, AI Overviews, AI Mode, Gemini and ChatGPT."],
          ["Overviews and AI Mode", "AI Overviews are a summary above the normal results. AI Mode opens into a chat."],
          ["Three shifts", "Search is becoming more intelligent, more personalized and more agentic, meaning it helps get tasks done."],
          ["AI can add or drop brands", "AI can introduce a brand to someone, or make them drop it from their list after one answer."],
          ["Rides and food", "Class point: for a ride, you open Uber and type where you go. For food, AI can help choose between burgers and sushi. Use AI where people have real choices."],
        ],
        "AI Overviews are a summary. AI Mode is a chat.",
        [
          pick("Which Google feature opens into a chat?", ["AI Overviews", "Shopping Ads", "AI Mode"], 2, "AI Mode is the chat-style search. Overviews sit above normal results."),
          pick("Google Search is becoming more intelligent, more personalized and more...?", ["Social", "Agentic", "Local"], 1, "She named three shifts: intelligent, personalized and agentic."),
          pick("Where would AI help most, in the class example?", ["Choosing what food to order", "Typing a ride destination", "Both the same"], 0, "Food has many choices, so AI helps. A ride is more functional."),
          pick("What can an AI answer do to a brand?", ["Nothing", "Add it or drop it from a shopper's list", "Delete the brand"], 1, "AI can help people discover brands and also lead them to exclude one."),
        ]),
      lvl("geo", "Be found by AI", "Make the brand easy for AI to find.", "◉",
        "Case time! A business school wants to be named by AI. What do you do?",
        [
          ["What is GEO?", "Generative Engine Optimization. You make your content easy for AI to find, so the AI mentions your brand."],
          ["The business school case", "A business school CMO has $50,000 a month in paid media, on Google Search and Meta. How should they respond to AI search? One answer is GEO, through free (organic) content."],
          ["GEO-first", "Plan content with GEO in mind from the start, not as an afterthought."],
          ["Where to write", "Your own site, relevant industry sites, and LinkedIn blogs and captions, because AI can read text. Reddit is a top driver too: real community experiences, never fake reviews."],
        ],
        "Write for people and for AI: clear text, on the right sites.",
        [
          pick("What is the goal of GEO for a university?", ["More ads in search", "Be among the first schools AI names", "Fewer website pages"], 1, "GEO aims to make the school one of the first few that AI answers mention."),
          pick("Which site did she call a top driver of AI visibility?", ["Reddit", "Wikipedia", "Pinterest"], 0, "She said Reddit is one of the top three drivers."),
          pick("Why do text captions help GEO?", ["They look prettier", "AI can read text", "They are free to print"], 1, "Search systems can read text, so captions and blogs help."),
          pick("What monthly paid media budget did the case give?", ["$5,000", "$500,000", "$50,000"], 2, "The case was a $50,000 monthly paid media budget."),
        ]),
      lvl("social", "Real or AI creators", "Real creators can out-engage AI ones.", "☺",
        "Next test: your pitch needs influencers. Real people or AI? Let's see what Grab found.",
        [
          ["AI influencers", "Brands can use AI influencers to make content at scale. But scale does not solve trust."],
          ["Real creators win", "She said real video creators can out-engage AI influencers by up to 15x. That is an upper limit, not an average."],
          ["Grab's change", "Grab tried AI-led influencer projects in some Southeast Asian markets, then dropped them for a while and went back to real creators on Meta and TikTok."],
          ["AI micro-dramas", "Grab also tried AI micro-dramas, placing the brand inside the story. People hooked on a storyline pay attention."],
          ["The balance", "Real people make the original assets. AI helps spread them."],
        ],
        "Humans create. AI scales.",
        [
          pick("Real video creators can out-engage AI influencers by up to how much?", ["2x", "15x", "100x"], 1, "Her figure was up to 15 times, which is an upper limit, not an average."),
          pick("What did the Grab team do about AI influencers?", ["Used only AI influencers", "Paid them the most", "Dropped them and went back to real creators"], 2, "They dropped AI influencers for a while and went back to real creators."),
          pick("Who makes the original assets, she says?", ["Real people", "Nobody", "Only AI"], 0, "Real people make original assets, and AI helps scale them."),
          pick("Where did Grab place the brand in its AI micro-dramas?", ["Only in a banner", "Inside relevant story scenes", "After the credits"], 1, "The brand was placed in relevant scenes, as contextual placement."),
        ]),
      lvl("creative", "Creative is the targeting", "Broad audience, many different ideas.", "✎",
        "Final round! You will run the campaign. Today the creative does the targeting.",
        [
          ["Old way, new way", "Before: insight, then targeting, then creative. Now creative is the new targeting, because the platform matches your ad to people."],
          ["Broad targeting", "Instead of hand-picking age, gender and city, platforms like Meta, TikTok and Google find the audience for you."],
          ["You need many ideas", "One or two similar ads get tired. Use different themes, hooks and formats."],
          ["Variation or new idea?", "Do not ask designers for a million sizes and colours, because AI can do that. Humans should create different core ideas."],
          ["Humans stay in control", "People control the inputs and what gets published. Use AI in moderation and never just take the first answer."],
        ],
        "Humans make the ideas. AI makes the variations.",
        [
          pick("Which line did she use about creative?", ["Creative is only decoration", "Creative is the new targeting", "Creative is a cost to cut"], 1, "She said creative is the new targeting, because the platform matches creative to people."),
          pick("With broad targeting, what do you need more of?", ["Different themes, hooks and formats", "One ad in many colours", "Only discount offers"], 0, "One or two similar ads are not enough."),
          pick("Who should make a million sizes and colours?", ["Designers by hand", "AI", "The client"], 1, "That kind of variation suits AI."),
          pick("What should humans create?", ["Different core ideas", "Resized copies", "Colour swaps"], 0, "Humans should develop different concepts, messages and themes."),
        ]),
    ],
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
