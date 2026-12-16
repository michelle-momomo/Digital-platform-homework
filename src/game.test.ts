import { describe, expect, it, vi } from "vitest";
import { D, compose, defaultCharacter, sanitizeCharacter } from "./avatar";
import { playable, regions } from "./content";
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
    expect(sanitizeCharacter(old)).toEqual({ ...defaultCharacter(), name: "Mina", studentId: "B123" });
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
    expect(playable).toHaveLength(4);
    expect(regions.filter((region) => region.locked)).toHaveLength(1);
    const blob = JSON.stringify(playable);
    expect(blob).not.toMatch(/210 million|59 million|every 90 minutes|5th market|5 million/i);
  });
});

describe("results", () => {
  it("does not throw when the sheet is missing", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("offline"))));
    await expect(
      postResult({
        timestamp: "t",
        name: "Mina",
        studentId: "",
        gender: "girl",
        hair: "bob",
        hairColor: "#F4A4C4",
        skin: "#F6C8A4",
        outfit: "#F8C8DC",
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
          expect(q.source.length).toBeGreaterThan(0);
        }
      }
    }
  });
});
