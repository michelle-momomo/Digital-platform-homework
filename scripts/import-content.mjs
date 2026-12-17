// Reads docs/content/*.md and writes src/content.generated.ts.
// Run: npm run import   (the output is committed; wording in the .md files is never changed here)
// Source lines are checked to exist but are never written to the output: the site shows no sources.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const FILES = { vibe: "vibe.md", agentic: "agentic.md", linkedin: "linkedin.md", capeio: "capeio.md", tiktok: "tiktok.md", mcsaatchi: "mcsaatchi.md" };
const TAGS = ["Idea", "Story", "Number", "Myth vs fact", "How to", "Compare", "Word"];

const fail = (file, line, msg) => {
  throw new Error(`${file}:${line + 1}: ${msg}`);
};
const after = (line, key) => (line.startsWith(key) ? line.slice(key.length).trim() : null);

function parseFile(id, file) {
  const lines = readFileSync(join(root, "docs/content", file), "utf8").split("\n").map((l) => l.replace(/\s+$/, ""));
  const out = { intro: "", glossary: [], gist: "", stats: [], levels: [] };
  let level = null;
  let i = 0;
  const next = () => lines[i++];

  while (i < lines.length) {
    const line = next();
    const at = i - 1;
    if (line === "" || line.startsWith("# ")) continue;

    let v;
    if ((v = after(line, "Intro:")) !== null) {
      out.intro = v;
      continue;
    }
    if ((v = after(line, "Glossary:")) !== null) {
      out.glossary = v.split(";").map((part) => {
        const [term, ...rest] = part.split(" - ");
        if (!term.trim() || !rest.length) fail(file, at, `bad glossary entry "${part}"`);
        return { term: term.trim(), meaning: rest.join(" - ").trim() };
      });
      continue;
    }
    if ((v = after(line, "Gist:")) !== null) {
      out.gist = v;
      continue;
    }
    if (line === "Numbers:") {
      while (i < lines.length && lines[i].startsWith("- ")) {
        const [value, label, ...extra] = next().slice(2).split(" | ").map((x) => x.trim());
        if (!value || !label || extra.length) fail(file, i - 1, "a Numbers row needs exactly: - value | label");
        out.stats.push({ value, label });
      }
      continue;
    }
    const lm = line.match(/^## Level (\d+): (.+)$/);
    if (lm) {
      level = { id: `l${lm[1]}`, title: lm[2].trim(), coach: "", cards: [], remember: "", steps: [] };
      out.levels.push(level);
      continue;
    }
    if (!level) fail(file, at, `unexpected text before the first level: "${line}"`);

    if ((v = after(line, "Coach line:")) !== null) {
      level.coach = v;
    } else if (line.startsWith("### ")) {
      const hm = line.slice(4).match(/^\[([^\]]+)\]\s+(.+)$/);
      if (!hm || !TAGS.includes(hm[1])) fail(file, at, `card heading needs a known [Tag]: "${line}"`);
      const body = [];
      let source = "";
      while (i < lines.length && lines[i] !== "" && !lines[i].startsWith("### ") && !lines[i].startsWith("Remember:") && !lines[i].startsWith("Questions:")) {
        const l = next();
        const s = after(l, "Source:");
        if (s !== null) source = s;
        else body.push(l);
      }
      if (!source) fail(file, at, `card "${hm[2]}" has no Source`);
      level.cards.push({ tag: hm[1], title: hm[2].trim(), body: body.join(" ").trim() });
    } else if ((v = after(line, "Remember:")) !== null) {
      level.remember = v;
    } else if (line === "Questions:") {
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        const qAt = i;
        const prompt = next().replace(/^\d+\. /, "").trim();
        const optLine = next().trim();
        const parts = optLine.split(/\s(?=[BC]\) )/).map((p) => p.replace(/^[ABC]\)\s*/, "").trim());
        if (parts.length !== 3 || !/^A\) /.test(optLine)) fail(file, qAt, `question needs exactly 3 options A) B) C): "${optLine}"`);
        const ans = after(next().trim(), "Answer:");
        const why = after(next().trim(), "Why:");
        const source = after(next().trim(), "Source:");
        if (!ans || !/^[ABC]$/.test(ans) || !why || !source) fail(file, qAt, `question "${prompt}" needs Answer / Why / Source lines`);
        level.steps.push({
          kind: "choice",
          prompt,
          options: parts.map((label, k) => ({ id: "abc"[k], label })),
          answer: ans.toLowerCase(),
          why,
        });
      }
    } else if ((v = after(line, "Mini-game:")) !== null) {
      level.steps.push(parseGame(file, at, v));
    } else {
      fail(file, at, `unexpected line: "${line}"`);
    }
  }

  function parseGame(file, at, kind) {
    const prompt = after(next(), "Prompt:");
    if (prompt === null) fail(file, at, "mini-game needs a Prompt line");
    const rows = (min) => {
      const r = [];
      while (i < lines.length && lines[i].startsWith("- ")) r.push(next().slice(2).split(" | ").map((f) => f.trim()));
      if (r.length < min) fail(file, at, `${kind} needs at least ${min} rows`);
      return r;
    };
    if (kind === "true-false") {
      const cards = rows(3).map(([text, tf, why, source], k) => {
        if (!["True", "False"].includes(tf) || !why || !source) fail(file, at, `bad true-false row "${text}"`);
        return { id: `c${k + 1}`, text, truth: tf === "True", why };
      });
      return { kind: "swipe", cards };
    }
    if (kind === "sort") {
      const b = after(next(), "Baskets:");
      const [left, right] = (b ?? "").split(" / ").map((x) => x.trim());
      if (!left || !right) fail(file, at, "sort needs a Baskets line");
      const cards = rows(3).map(([text, basket, why, source], k) => {
        if (basket !== left && basket !== right) fail(file, at, `sort row "${text}" names an unknown basket "${basket}"`);
        if (!why || !source) fail(file, at, `bad sort row "${text}"`);
        return { id: `c${k + 1}`, text, basket: basket === left ? "left" : "right", why };
      });
      return { kind: "sort", how: prompt, left, right, cards };
    }
    if (kind === "match") {
      const pairs = rows(3).map(([pair, why, source], k) => {
        const cut = pair.indexOf(" = ");
        if (cut < 0 || !why || !source) fail(file, at, `bad match row "${pair}"`);
        return { id: `p${k + 1}`, left: pair.slice(0, cut).trim(), right: pair.slice(cut + 3).trim(), why };
      });
      return { kind: "match", how: prompt, pairs };
    }
    if (kind === "order") {
      const items = after(next(), "Order:");
      const why = after(next(), "Why:");
      const source = after(next(), "Source:");
      if (!items || !why || !source) fail(file, at, "order needs Order / Why / Source lines");
      return { kind: "order", prompt, items: items.split(" > ").map((label, k) => ({ id: `i${k + 1}`, label: label.trim() })), why };
    }
    return fail(file, at, `unknown mini-game "${kind}"`);
  }

  if (!out.gist) throw new Error(`${file}: missing Gist:`);
  if (out.stats.length !== 3) throw new Error(`${file}: Numbers: needs exactly 3 rows, found ${out.stats.length}`);
  if (out.levels.length !== 6) throw new Error(`${file}: expected 6 levels, found ${out.levels.length}`);
  return out;
}

const data = {};
for (const [id, file] of Object.entries(FILES)) data[id] = parseFile(id, file);

const header = `// GENERATED by scripts/import-content.mjs from docs/content/*.md. Do not edit by hand: run \`npm run import\`.
import type { Level } from "./content";

export type RegionContent = {
  intro: string;
  glossary: { term: string; meaning: string }[];
  gist: string;
  stats: { value: string; label: string }[];
  levels: Level[];
};

`;
const body = Object.entries(data)
  .map(([id, d]) => {
    const levels = d.levels.map((lv) => ({
      id: lv.id,
      title: lv.title,
      sticker: lv.remember,
      limitMs: 0, // set in content.ts from the number of questions a level produces
      learn: { icon: "", points: lv.cards.map((c) => c.title), coach: lv.coach, cards: lv.cards, remember: lv.remember },
      steps: lv.steps,
    }));
    return `  ${id}: ${JSON.stringify({ intro: d.intro, glossary: d.glossary, gist: d.gist, stats: d.stats, levels }, null, 1).replace(/\n/g, "\n  ")},`;
  })
  .join("\n");
writeFileSync(join(root, "src/content.generated.ts"), `${header}export const generated: Record<string, RegionContent> = {\n${body}\n};\n`);
const n = Object.values(data).flatMap((d) => d.levels).length;
const q = Object.values(data).flatMap((d) => d.levels.flatMap((l) => l.steps.filter((s) => s.kind === "choice"))).length;
console.log(`imported ${Object.keys(data).length} islands, ${n} levels, ${q} questions`);
