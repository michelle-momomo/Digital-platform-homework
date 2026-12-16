# Content brief for Cowork: make the learning content richer

Read this whole file first. Your job is the CONTENT (learn pages and quiz questions). Do not change the code or the look. Claude Code will import what you write.

## 1. What the site is

A web quiz that reviews guest-speaker sessions of the ESSEC MSc "Digital Platforms" course.
Live: https://digital-platform-homework.vercel.app/
Owner: Sijie Du. English only. For a stranger (the professor, classmates) who did not attend.

Flow for each level: a LEARN page (read first) -> short QUIZ (one question at a time, tap one of 3 options) -> stars.
Wrong picks never reveal the answer. After a right pick the "why" sentence is shown.

## 2. What is in it today (6 islands, 6 levels each, 110 questions)

| Island | Date | Speaker | Learn pages today | Questions per level today |
|---|---|---|---|---|
| Vibe Coding | 9 Oct | LaunchLab (Yibo, Nirvan, Rishabh) | 1 to 3 one-line points | 2 to 3 |
| Agentic AI | 30 Oct | Nick Goh, CMO, Yellow Pages Singapore | 1 to 3 one-line points | 2 to 3 |
| LinkedIn | 13 Nov | Cindy Leong, Head of Scaled Agency Development APAC, LinkedIn | 1 to 3 one-line points | 2 to 3 |
| Cape.io | 20 Nov | Vitaliy Nechaev, Head of ASEAN, Cape.io | 1 to 3 one-line points | 2 |
| TikTok | 4 Dec | Anna, Global Accounts, TikTok | 4 to 5 short cards + 1 line to remember | 4 |
| M&C Saatchi Performance | 4 Dec | Melissa and a colleague (second name unclear) | 4 to 5 short cards + 1 line to remember | 4 |

Level titles are in `src/content.ts` (the file that holds all content).

## 3. The problem

- The learn pages are too thin, especially the first four islands. A stranger cannot learn the session from them.
- Many questions are too easy: the answer is almost written in the question, and the wrong options are silly.
- It feels like a game, not like a real course website. The owner wants more substance, like a proper page per session.

## 4. What I want from you

For EACH of the 6 islands, for EACH of its 6 levels, write:

A. **Learn text**: 4 to 6 short sections. Each section has a plain headline and 2 to 4 sentences (about 120 to 200 words per level in total). Cover: what the speaker said, why it matters, one real example or number from the session, and one line "Remember this". Simple words, no jargon without a one-line explanation.

B. **5 to 6 questions** per level, all multiple choice with exactly 3 options (one right):
- No question may be answerable without reading the learn text.
- The 2 wrong options must be plausible (something a student might really believe), never silly or absurd.
- Mix: facts and numbers, "which example fits this idea", and short real situations ("A brand wants X. What would the speaker do?").
- Never use "all of the above" or "none of the above".
- A one-sentence "why" for the right answer, written from the lecture, not a restatement of the question.

C. For each island, a short **intro** (3 to 4 sentences: who the speaker is, the big idea of the session) and a **glossary** of 5 to 8 terms with one-line meanings.

## 5. Hard rules

1. Use ONLY the user's own course materials. Never invent facts, numbers, quotes or company claims. If something is unclear in the sources, leave it out.
2. Keep every existing correct answer true. You may reword and extend the old questions, but do not contradict them.
3. Every question and every learn section must say where it comes from: deck page (for example "Cape.io deck p. 17") or "Class notes, <date>". (The source tags are shown on quiz feedback, not on learn pages.)
4. Items marked "[待核实]" (to verify) in the notes must NOT be used as facts.
5. English only. No Chinese in anything you write for the site.
6. Do not name or describe students. Speaker names and titles exactly as in the decks.

## 6. Where the source material is (all on this Mac)

- Knowledge base (organised notes per session):
  `~/Desktop/digital platform 整理知识库/DP_Digital_Platform_知识库/2_AI知识库/课堂档案/`
  Files: `DP_S08_2026-12-04_嘉宾_TikTok.md` (68 knowledge points), `DP_S08_2026-12-04_嘉宾_MC_Saatchi_Performance.md` (72 points), and the matching files for the other sessions.
  Each file has sections: B full lecture content, C cases, D numbers, E terms, F speaker opinions, I items to verify.
- Raw materials (decks and PDFs) are in the same knowledge-base folder tree, in the raw-materials folders. Cape.io, LinkedIn, Agentic AI and Vibe Coding have decks with page numbers; TikTok and M&C Saatchi have class notes only (no decks).
- Existing site content for reference: `src/content.ts` in the project folder `~/Desktop/digital platform游戏平台/`.

## 7. Output format

One markdown file per island, saved in `docs/content/` in the project folder, named `vibe.md`, `agentic.md`, `linkedin.md`, `capeio.md`, `tiktok.md`, `mcsaatchi.md`.

```
# <Island title> (<date>) - <speaker, title>
Intro: ...
Glossary: term - meaning; ...

## Level 1: <title>
Coach line (what the speaker would say to the player, 1 to 2 sentences): ...
### <Section headline>
<2 to 4 sentences>
### <Section headline>
...
Remember: <one sentence>
Questions:
1. <question>
   A) ... B) ... C) ...
   Answer: B
   Why: <one sentence>
   Source: <deck page or class notes date>
2. ...
```

When done, tell the owner: how many levels and questions you wrote per island, and list anything you left out because the source was unclear. Claude Code will then import the files into the site.
