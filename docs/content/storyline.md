# Storyline: the intern who becomes CMO

Approved direction from the owner: main story = "intern gets promoted", plus collectible cards and daily commissions. This file tells the site how to wrap the content in `docs/content/*.md` in that story. It adds no new facts about the lectures; all learning content stays in the island files.

English only on screen. No real logos (no school crest, no company logos drawn by us). The school is named in text only.

## 1. Who the player is

- The player is an ESSEC student on the Singapore campus (MSc Marketing Management & Digital) who has just landed an internship at **Pixel & Co.**, a fictional marketing agency. The player's pixel pet is their avatar.
- First day is a Friday. Guest sessions were on Fridays, so every island opens with "It's Friday. A new client just walked in."
- The player's manager at Pixel & Co. gives each mission. The manager is a fictional character (a pixel pet in a blazer, named **Pip**). Pip never quotes the speakers; Pip only hands over missions. Everything the speakers said lives on the learn cards, each with its source.

Opening text (cover, first visit):
> Welcome to Pixel & Co. You start Friday. Six clients, six missions, one desk by the window. Clear a mission, earn a promotion. Make it to CMO before finals.

## 2. Promotions (one per island)

Clearing all 6 levels of an island = one promotion. Islands can be played in any order; the title counts how many islands are cleared.

| Islands cleared | Title on the player's badge |
|---|---|
| 0 | Intern |
| 1 | Junior Executive |
| 2 | Account Executive |
| 3 | Senior Account Executive |
| 4 | Strategist |
| 5 | Head of Growth |
| 6 | CMO |

Promotion moment: confetti, the new title on the badge, and a one-line note from Pip ("Promoted to Strategist. The corner office is still taken, but your desk now has a plant.").

## 3. Missions (one per island)

Each island is one client mission. The client is described in generic or fictional terms, never as a real company's actual project.

| Island | Mission card title | Mission brief from Pip | Level coach lines |
|---|---|---|---|
| Vibe Coding (9 Oct, LaunchLab) | Ship the site | "Our client needs a course website live by Monday. Design it, build it, get it online." | Use the Coach line in `vibe.md` |
| Agentic AI (30 Oct, Nick Goh) | Hire an AI team | "You are a team of one this week. Set up six AI seats that hand work down a chain, but you approve before anything ships." | `agentic.md` |
| LinkedIn (13 Nov, Cindy Leong) | Get found by AI | "A B2B software client says buyers ask ChatGPT before they ever call sales. Make sure the AI knows who we are." | `linkedin.md` |
| Cape.io (20 Nov, Vitaliy Nechaev) | Scale the creative | "One beautiful key visual. Ten thousand versions due. Also, Pip wants to know: are you staying in Singapore after this?" | `capeio.md` |
| TikTok (4 Dec, Yinren Peh) | Launch the snack | "A new snack brand wants to be seen, loved and bought, all in one app." | `tiktok.md` |
| M&C Saatchi Performance (4 Dec) | Win the pitch | "Pitch in one week. Everyone else will bring the same AI answer. Don't." | `mcsaatchi.md` |

Inside a mission, each level is one task. Show the level title as the task name and the file's Coach line as Pip's message at the top of the level.

## 4. Small ESSEC Singapore touches (text only)

1. **Friday clients**: the line "It's Friday. A new client just walked in." opens every island.
2. **Vibe Coding easter egg**: after clearing the island, Pip says: "Fun fact: the workshop's homework was a website with a tab for every guest speaker. You are playing one." (LaunchLab deck p. 29 set this task.)
3. **Cape.io side quest, "Staying in Singapore?"**: an optional bonus card after the island, using only his slide: the age-25 row of his salary table (7,010 to 11,014 SGD a month) and "When you are young, you need to be in Asia". Label it "From the speaker's slide, not visa advice." (Cape.io deck pp. 14 to 16.)
4. **Final boss, "Last class before finals"**: a 12-question review across all islands. Passing it gives a certificate: "<name> · <title> · Digital Platforms guest sessions · ESSEC Singapore, 2026". Plain text, no crest.
5. **Card back badge**: an original pink pixel shield with the player's pet and the words "ESSEC SINGAPORE 2026". The shield shape and art are our own; it must not copy or resemble the real ESSEC crest or logo.

## 5. Collectible cards

Every learn section in the island files is one card. That is about 180 cards across 36 levels.

- **When you get them**: clearing a level adds its cards to the album. Getting 3 stars on that level turns them into the shiny version (a holo shimmer border).
- **Rarity comes from the card type tag** in the island files:

| Tag | Rarity | Look |
|---|---|---|
| `[Idea]`, `[How to]`, `[Word]`, `[Compare]` | Common | white card, ink border |
| `[Story]`, `[Number]` | Rare | gold border, big number or a "case" ribbon |
| `[Myth vs fact]` | Special | split card, "MYTH" on top, "FACT" below |

- **Card front**: type label, headline, the section text, and no source line.
- **Album page**: one page per island, six rows (one per level), with empty grey slots for cards not yet earned so players can see what is left.
- **Counts on the map**: each island banner can show "cards 12 / 30".
- No paid packs, no random draws. Every card is earned by learning.

## 6. Daily commissions

Three short tasks a day from Pip, drawn from levels the player has already cleared.

- **Pick**: 3 questions from the player's cleared levels. Priority goes first to questions the player got wrong before, then to questions not seen for longest.
- **Spacing**: a question answered right comes back after 1 day, then 3 days, then 7 days. A wrong answer resets it to 1 day.
- **Reward**: a streak counter on the badge ("4-day streak") and a small coffee-cup stamp per day. Nothing to spend; it only shows consistency.
- **Copy**: "Pip left 3 sticky notes on your desk." Each sticky note is one question, with the same feedback rules as the levels (wrong answers never reveal the answer; the "why" appears after a right pick).
- If no level is cleared yet, the commissions panel says "Clear your first level to get commissions."

## 7. Where the data comes from

| Story element | Source in `docs/content` |
|---|---|
| Island intro and glossary | `Intro:` and `Glossary:` lines |
| Pip's message per level | `Coach line:` |
| Learn cards and album cards | each `### [Tag] Headline` section, its body, and its `Source:` line |
| Level quiz | `Questions:` |
| Extra game in the level | `Mini-game:` block (format in `README.md`) |
| Daily commissions and final boss | random draw from all `Questions:` of cleared levels |
