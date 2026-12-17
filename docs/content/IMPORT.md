# Import brief for Claude Code: put docs/content into the game

Goal: the game plays the new content in `docs/content/*.md` (6 islands x 6 levels, learn cards, 5-6 questions and one mini-game per level). The pixel design, pet creator and map already exist in `src/`; do not redo them. Do not change any wording in the content files. If a text looks wrong, tell the owner instead of editing it.

Read first: `docs/content/README.md` (file format, card tags, mini-game blocks) and `docs/content/storyline.md` (story and the later collectible-card features).

## Phase 1: make the new content playable (do this first, then stop and let the owner play)

1. **Parser.** Write a small script (for example `scripts/import-content.ts`) that reads the six files and writes a generated data file (for example `src/content.generated.ts`). Run it from `npm run build` and `npm run dev`, or commit its output. Keep the old `src/content.ts` data until the new data is verified, then switch `regions` over.
2. **Region mapping.** Keep the existing region ids: `vibe`, `agentic`, `linkedin`, `capeio`, `tiktok`, `mcsaatchi`. Keep map position, colour and landmark from the current regions. From each file take:
   - first line `# Name (date) - Speaker, role` -> `when`, `who`, `role` (the site already credits speakers; keep what it shows now unless the file is more exact)
   - `Intro:` and `Glossary:` -> new optional region fields (show the intro on the island page; glossary terms can be a small "Words" panel)
3. **Level mapping.** Each `## Level N: Title` becomes a level. Use new level ids `l1`..`l6` and the heading text as `title`.
   - `Coach line:` -> `learn.coach`
   - each `### [Tag] Headline` + body + `Source:` -> one `learn.cards` entry. Extend the card type from `{ title, body }` to `{ tag, title, body }`. Show the tag as a small label. Do NOT show the source anywhere under the card. Strip the tag if you do not use it.
   - `Remember:` -> `learn.remember`
   - `Questions:` 1-6 -> `ChoiceStep` (prompt, options a/b/c from `A) B) C)`, `answer` lower-cased, `why`, `source`)
   - `Mini-game:` -> one extra step: `true-false` -> `swipe`, `sort` -> `sort`, `match` -> `match`, `order` -> `order`. Field separator is ` | `. See README for exact fields.
   - `limitMs`: keep the existing rule (12 s per question), counting the questions that `toQuestions` produces for the level.
4. **Keep the game rules as they are.** `toQuestions`, `whyFor` (no explanation after a wrong pick), `starsFor` (1 star finish, 2 stars at least 60 percent first try, 3 stars all first try), auto-advance timing, "see why, fix it yourself". The match, sort and swipe mini-games already expand into one-tap questions in `quiz.ts`.
5. **Saved progress.** Level keys are `region.id + level.id`. LinkedIn's level order and ids changed; Cape.io has two old questions that moved to other levels. Choose one: (a) bump the save schema and clear level progress but keep the pet and name, or (b) write a one-time mapping from old ids to new. Option (a) is fine for this release. Tell the owner which you chose.
6. **Tests.** Update `src/game.test.ts` and `src/model.test.ts` for the new ids. Add a content test that checks: every level has 4-6 learn cards, 5-6 questions, one mini-game, and a `Remember` line; every question has exactly 3 options and an answer among them; every learn card and question has a source; no Chinese characters in any text shown on screen; no "all of the above" / "none of the above".
7. **Check by playing.** `npm run build`, `npm test`, then play at least one level of each island at 375 px and 1024 px widths: learn cards, a wrong pick (no answer revealed), a right pick (why shown), the mini-game, the result screen, next level unlocks. Rules that must stay: UI text English only, green only means correct, red only means wrong.
8. **Do not deploy.** Work on a new branch and open a PR. Do not merge or push to the live branch; the owner decides when to launch.

## Phase 2: collectible cards and daily commissions (only after phase 1 is merged and playable)

Follow `docs/content/storyline.md` sections 5 and 6: every learn card is a collectible, cleared level adds its cards to the album, 3 stars gives the shiny version, rarity comes from the tag; daily commissions are 3 questions from cleared levels, wrong ones first, spaced 1 / 3 / 7 days. Implement this in two steps: album first, daily commissions second. The ESSEC Singapore touches in the storyline are text only; the card-back badge is an original pink pixel shield with "ESSEC SINGAPORE 2026"; it must not copy or resemble the real ESSEC crest or logo.

## Known notes from the content review

- TikTok and M&C Saatchi have fewer number questions.
- Unverified items were left out of the content on purpose. Do not add them back.
- Two review files with every check are kept by the owner; if the owner asks, they are in the content author's workspace, not in the repo.


## Hard rule: never show where content comes from

No screen, card, question, explanation, tooltip, share text, meta tag, footer or code comment on the site may say or hint that content comes from a recording, notes, transcript, slides, decks or any other source. `Source:` lines and the last field of match/sort/true-false items are internal records only: parse them if needed but never import them into UI strings, and drop the `source` fields from the data types. Do not add phrases such as "from class", "per the deck", "on the slide".


## New: Gist and Numbers per island

Each island file now has, right after `Glossary:`, a `Gist:` line (two sentences) and a `Numbers:` block of three lines `- value | label`. Parse them into the region data (`gist: string`, `stats: {value, label}[3]`) and show them on the island intro screen before the player picks a level: the gist as a short paragraph, the numbers as three big stat tiles. These are plain statements: no source, no speaker names. Add them to the content test (every island has one gist and exactly three numbers).
