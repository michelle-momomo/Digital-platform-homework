import { describe, expect, it, vi } from "vitest";
import { D, compose, defaultCharacter, sanitizeCharacter } from "./avatar";
import { playable, regions } from "./content";
import { toQuestions } from "./quiz";
import { orderHits, rate, voiceRank } from "./logic";
import { postResult } from "./results";
import { parseSave } from "./storage";

describe("scoring", () => {
  it("gives three stars only for a fast perfect run", () => {
    expect(rate(4, 4, 1000, 5000).stars).toBe(3);
    expect(rate(4, 4, 9000, 5000).stars).toBe(2);
    expect(rate(1, 4, 1000, 5000).stars).toBe(1);
  });
  it("counts an order by position", () => {
    expect(orderHits(["a", "c", "b"], ["a", "b", "c"])).toBe(1);
  });
  it("names the LinkedIn ladder", () => {
    expect(voiceRank(0)).toBe("Newbie");
    expect(voiceRank(1)).toBe("Active");
    expect(voiceRank(3)).toBe("Industry Expert");
    expect(voiceRank(6)).toBe("Top Voice");
  });
});

describe("pet", () => {
  it("keeps a valid pet as it is", () => {
    const pet = { ...defaultCharacter(), name: "Mia", animal: "bunny", fur: "lilac", top: "jersey" };
    expect(sanitizeCharacter(pet)).toEqual(pet);
  });
  it("turns an old pixel kid into the default pet with the same name and ID", () => {
    const old = { name: "Mina", studentId: "B123", gender: "boy", hair: "spiky", hairColor: "#F4A4C4", skin: "#F6C8A4", outfit: "#F8C8DC" };
    const pet = sanitizeCharacter(old);
    expect(pet).toEqual({ ...defaultCharacter(), name: "Mina" });
    expect(pet).not.toHaveProperty("studentId");
  });
  it("replaces unknown clothes with defaults and rejects a missing name", () => {
    expect(sanitizeCharacter({ name: "Zed", animal: "cat", top: "spacesuit" })?.top).toBe(defaultCharacter().top);
    expect(sanitizeCharacter({ name: "  ", animal: "cat" })).toBeNull();
  });
  it("draws every animal with every ready outfit inside the grid", () => {
    for (const animal of ["cat", "dog", "bunny"] as const) {
      for (const { name, ...look } of D.looks) {
        const g = compose({ ...defaultCharacter(), ...look, animal, name });
        expect(g.length).toBe(D.H);
        expect(g.flat().filter(Boolean).length).toBeGreaterThan(200);
      }
    }
  });
});

describe("content", () => {
  it("has a path of 6 levels in each open region and no uncertain counts", () => {
    for (const region of playable) expect(region.levels).toHaveLength(6);
    expect(playable).toHaveLength(6);
    expect(regions.filter((region) => region.locked)).toHaveLength(1);
    const blob = JSON.stringify(playable);
    expect(blob).not.toMatch(/210 million|59 million|every 90 minutes|5th market|5 million/i);
  });
});

describe("imported content", () => {
  const cjk = /[\u3400-\u9fff]/;
  it("gives every level 4-6 learn cards, 5-6 questions, one mini-game and a remember line", () => {
    for (const region of playable) {
      expect(region.intro, region.id).toBeTruthy();
      expect(region.glossary?.length, region.id).toBeGreaterThanOrEqual(5);
      for (const level of region.levels) {
        const tag = `${region.id}/${level.id}`;
        const cards = level.learn?.cards ?? [];
        expect(cards.length, tag).toBeGreaterThanOrEqual(4);
        expect(cards.length, tag).toBeLessThanOrEqual(6);
        expect(level.learn?.remember, tag).toBeTruthy();
        expect(level.learn?.coach, tag).toBeTruthy();
        const choices = level.steps.filter((s) => s.kind === "choice");
        expect(choices.length, tag).toBeGreaterThanOrEqual(5);
        expect(choices.length, tag).toBeLessThanOrEqual(6);
        expect(level.steps.length - choices.length, tag).toBe(1);
        for (const step of choices) {
          expect(step.options, `${tag} ${step.prompt}`).toHaveLength(3);
          expect(step.options.map((o) => o.id)).toContain(step.answer);
          expect(step.why, `${tag} ${step.prompt}`).toBeTruthy();
        }
      }
    }
  });
  it("shows only English and no all/none of the above", () => {
    const blob = JSON.stringify(playable);
    expect(blob).not.toMatch(cjk);
    expect(blob).not.toMatch(/all of the above|none of the above/i);
  });
  it("never assigns a gender to a speaker (no he/she/his/her)", () => {
    const blob = JSON.stringify(playable.map((r) => ({ intro: r.intro, levels: r.levels })));
    expect(blob).not.toMatch(/\b(he|she|his|her|him|hers)\b/i);
  });
  it("gives every question an explanation", () => {
    for (const region of playable)
      for (const level of region.levels)
        for (const q of toQuestions(level, region.id)) {
          expect(q.why, q.id).toBeTruthy();
          expect(q.options.map((o) => o.id)).toContain(q.answer);
        }
  });
  it("carries no source anywhere in the shipped data", () => {
    expect(JSON.stringify(playable)).not.toMatch(/"source/i);
  });
  it("gives every island one gist and exactly three numbers", () => {
    for (const region of playable) {
      expect(region.gist?.length, region.id).toBeGreaterThan(20);
      expect(region.stats, region.id).toHaveLength(3);
      for (const stat of region.stats ?? []) {
        expect(stat.value, region.id).toBeTruthy();
        expect(stat.label, region.id).toBeTruthy();
      }
    }
  });
  it("keeps the time limit at 12 s per question", () => {
    for (const region of playable)
      for (const level of region.levels) expect(level.limitMs).toBe(toQuestions(level, region.id).length * 12000);
  });
});

describe("save schema", () => {
  it("keeps the pet and name but drops level results saved under the old content", () => {
    const old = JSON.stringify({ character: { ...defaultCharacter(), name: "Mina" }, levels: { "vibe:pipeline": { stars: 3, score: 3, correct: 3, total: 3, ms: 1, at: "x" } } });
    const loaded = parseSave(old);
    expect(loaded.character?.name).toBe("Mina");
    expect(Object.keys(loaded.levels)).toHaveLength(0);
    const fresh = parseSave(JSON.stringify({ schema: 2, levels: { "vibe:l1": { stars: 2, score: 2, correct: 2, total: 3, ms: 1, at: "x" } } }));
    expect(Object.keys(fresh.levels)).toEqual(["vibe:l1"]);
  });
});

describe("results", () => {
  it("does not throw when the sheet is missing", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("offline"))));
    await expect(
      postResult({
        timestamp: "t",
        name: "Mina",
        pet: "cat · girl",
        region: "vibe",
        level: "pipeline",
        stars: 1,
        score: 10,
        correct: 1,
        total: 4,
        timeMs: 1000,
        kind: "level",
      }),
    ).resolves.toBeUndefined();
    vi.unstubAllGlobals();
  });
  it("drops a broken save", () => {
    expect(parseSave("{").character).toBeNull();
  });
});

describe("quiz", () => {
  it("turns every level into questions whose answer is one of the options", async () => {
    const { toQuestions } = await import("./quiz");
    for (const region of playable) {
      for (const level of region.levels) {
        const questions = toQuestions(level, region.id);
        expect(questions.length).toBeGreaterThan(0);
        for (const q of questions) {
          expect(q.options.map((o) => o.id)).toContain(q.answer);
          expect(new Set(q.options.map((o) => o.id)).size).toBe(q.options.length);
        }
      }
    }
  });
});
