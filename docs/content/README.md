# docs/content: richer learning content, one file per island

Files: `vibe.md`, `agentic.md`, `linkedin.md`, `capeio.md`, `tiktok.md`, `mcsaatchi.md`.
Each follows the format in `docs/content-brief-cowork.md` section 7, with two small, optional additions so the learn pages and games can be more varied. An importer that ignores the additions still gets valid content.

## Addition 1: a card type on each learn section

A section headline may start with a type tag in square brackets:

```
### [Story] Four of seven gave the same answer
```

| Tag | What the card is | Suggested look |
|---|---|---|
| `[Idea]` | The core point the speaker made | plain card |
| `[Story]` | A case or example the speaker told | card with a small "case" label |
| `[Number]` | A figure from the session | big number on top, sentence below |
| `[Myth vs fact]` | A belief people hold, then what the speaker said | two halves: "Myth" / "Fact" (the first sentence is the myth, the rest is the fact) |
| `[How to]` | Steps the speaker showed | numbered steps |
| `[Compare]` | Two things side by side | two columns; sentences "A: ..." and "B: ..." |
| `[Word]` | A term and its meaning | term large, meaning below |

Strip the tag if the site does not use it. The headline after the tag is plain text.

Every learn section ends with its own line `Source: <deck page or class notes date>`, as the brief requires. It is an internal record only. Never show it to players.

## Addition 2: one mini-game per level

After the questions, each level has one `Mini-game:` block that maps to a game type the site already has (swipe, sort, match, order).

```
Mini-game: true-false
Prompt: <one line>
- <statement> | True | <why> | <source>
- <statement> | False | <why> | <source>

Mini-game: sort
Prompt: <one line>
Baskets: <left> / <right>
- <item> | <left or right basket name> | <why> | <source>

Mini-game: match
Prompt: <one line>
- <left> = <right> | <why> | <source>

Mini-game: order
Prompt: <one line>
Order: <item 1> > <item 2> > <item 3> > <item 4>
Why: <one sentence>
Source: <source>
```

Fields are separated by ` | `. No field contains a `|` character.

## Sources

- `<Name> deck p. N` means the guest speaker's own slide deck, page N of the PDF in the knowledge base raw-materials folder.
- `Source:` values are internal only and are never displayed on the site.
- Nothing unverified is used as a fact.


## Gist and Numbers

After `Glossary:` each island has `Gist:` (two sentences) and `Numbers:` with three lines `- value | label`. They are shown on the island intro screen.
