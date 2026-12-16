import type { Level } from "./content";

/** One tap question. Every level, whatever its original game type, is played as a list of these. */
export type Question = {
  id: string;
  /** Small line above the question, e.g. the original instruction. */
  context?: string;
  prompt: string;
  options: { id: string; label: string }[];
  answer: string;
  why: string;
  source: string;
};

const arrow = " → ";

/**
 * Turn a level's steps into plain multiple-choice questions.
 * Questions, answers, explanations and lecture pages come straight from content.ts.
 */
export function toQuestions(level: Level, regionId: string): Question[] {
  const out: Question[] = [];
  level.steps.forEach((step, si) => {
    const id = (x: string) => `${regionId}-${level.id}-${si}-${x}`;
    switch (step.kind) {
      case "choice":
        out.push({ id: id("choice"), prompt: step.prompt, options: step.options, answer: step.answer, why: step.why, source: step.source });
        break;
      case "order": {
        const right = step.items.map((item) => item.label);
        const reversed = [...right].reverse();
        const rotated = [...right.slice(1), right[0]];
        const swapped = [right[1], right[0], ...right.slice(2)];
        const seen = new Set<string>();
        const options = [right, reversed, rotated, swapped]
          .map((list) => list.join(arrow))
          .filter((label) => (seen.has(label) ? false : (seen.add(label), true)))
          .slice(0, 3)
          .map((label, i) => ({ id: i === 0 ? "right" : `wrong${i}`, label }));
        out.push({ id: id("order"), context: step.prompt, prompt: "Which order is right?", options, answer: "right", why: step.why, source: step.source });
        break;
      }
      case "assign":
        for (const task of step.tasks) {
          out.push({
            id: id(task.id),
            // Keep the level's own line unless it describes the old drag game.
            context: /drag/i.test(step.prompt) ? "Which one does this job?" : step.prompt,
            prompt: task.label,
            options: step.agents.map((agent) => ({ id: agent.id, label: agent.label })),
            answer: task.agent,
            why: task.why,
            source: task.source,
          });
        }
        break;
      case "swipe":
        for (const card of step.cards) {
          out.push({
            id: id(card.id),
            context: "True or false?",
            prompt: card.text,
            options: [
              { id: "true", label: "True" },
              { id: "false", label: "False" },
            ],
            answer: card.truth ? "true" : "false",
            why: card.why,
            source: card.source,
          });
        }
        break;
      case "sort":
        for (const card of step.cards) {
          out.push({
            id: id(card.id),
            context: `${step.left} or ${step.right}?`,
            prompt: card.text,
            options: [
              { id: "left", label: step.left },
              { id: "right", label: step.right },
            ],
            answer: card.basket,
            why: card.why,
            source: card.source,
          });
        }
        break;
      case "match":
        for (const pair of step.pairs) {
          out.push({
            id: id(pair.id),
            context: "Which one goes with it?",
            prompt: pair.left,
            options: step.pairs.map((p) => ({ id: p.id, label: p.right })),
            answer: pair.id,
            why: pair.why,
            source: pair.source,
          });
        }
        break;
      case "memory":
        for (const pair of step.pairs) {
          out.push({
            id: id(pair.id),
            context: "Which one goes with it?",
            prompt: pair.a,
            options: step.pairs.map((p) => ({ id: p.id, label: p.b })),
            answer: pair.id,
            why: pair.why,
            source: pair.source,
          });
        }
        break;
      case "chat": {
        const right = step.replies.find((reply) => reply.ok)!;
        out.push({
          id: id("chat"),
          context: "Pick the right reply.",
          prompt: step.says,
          options: step.replies.map((reply) => ({ id: reply.id, label: reply.text })),
          answer: right.id,
          why: right.why,
          source: right.source,
        });
        break;
      }
      case "poker":
        for (const card of step.cards) {
          out.push({
            id: id(card.id),
            context: "Hold or fold?",
            prompt: card.text,
            options: [
              { id: "hold", label: "Hold" },
              { id: "fold", label: "Fold" },
            ],
            answer: card.hold ? "hold" : "fold",
            why: card.why,
            source: card.source,
          });
        }
        break;
    }
  });
  return out;
}

/**
 * The explanation to show after a pick: only after a right pick.
 * A wrong pick shows no reason, so it never gives the answer away.
 */
export function whyFor(question: Question, picked: string): { why: string; source: string } | null {
  return picked === question.answer ? { why: question.why, source: question.source } : null;
}

/** 1★ for finishing, 2★ for at least 60% right on the first try, 3★ for all right on the first try. */
export function starsFor(firstTry: number, total: number): 1 | 2 | 3 {
  if (total > 0 && firstTry === total) return 3;
  if (total > 0 && firstTry / total >= 0.6) return 2;
  return 1;
}

export type LearnPoint = { text: string; source: string };
export type LearnCard = { tag?: string; title: string; body?: string; source?: string; remember?: boolean };

/** The cards shown one at a time before the quiz. */
export function learnCards(level: Level, questions: Question[]): LearnCard[] {
  const l = level.learn;
  if (l?.cards?.length) {
    const cards: LearnCard[] = l.cards.map((c) => ({ tag: c.tag, title: c.title, body: c.body, source: c.source }));
    if (l.remember) cards.push({ title: "Remember this", body: l.remember, remember: true });
    return cards;
  }
  return learnFor(level, questions).map((p) => ({ title: p.text }));
}

/**
 * What to read before the quiz. Levels with a written learn card use it;
 * the others get the explanations of their own questions (lecture text, deduplicated).
 */
export function learnFor(level: Level, questions: Question[]): LearnPoint[] {
  if (level.learn) return level.learn.points.map((text) => ({ text, source: level.learn!.source }));
  const seen = new Set<string>();
  const points: LearnPoint[] = [];
  for (const q of questions) {
    if (seen.has(q.why)) continue;
    seen.add(q.why);
    points.push({ text: q.why, source: q.source });
  }
  return points.slice(0, 4);
}
