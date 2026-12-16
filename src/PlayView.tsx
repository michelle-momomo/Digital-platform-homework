import { useEffect, useMemo, useRef, useState } from "react";
import { Sprite } from "./AvatarView";
import type { Level, Region } from "./content";
import { learnFor, starsFor, toQuestions, whyFor, type Question } from "./quiz";
import { sfx } from "./sfx";
import { useGame } from "./store";
import type { LevelResult } from "./storage";

type PlayProps = {
  region: Region;
  level: Level;
  index: number;
  muted: boolean;
  onExit: () => void;
  onDone: (result: LevelResult) => void;
};

function shuffle<T>(items: T[]) {
  // Fisher-Yates
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Every level is one short quiz: one question at a time, tap an answer,
 * see right or wrong under the options, then go on. A wrong pick can be
 * retried; only the first try counts for stars.
 */
export function PlayView({ region, level, index, muted, onExit, onDone }: PlayProps) {
  const game = useGame();
  const questions = useMemo(
    // Two-way choices (True/False, Hold/Fold, two groups) keep their order; the rest are shuffled.
    () => toQuestions(level, region.id).map((q) => ({ ...q, options: q.options.length > 2 ? shuffle(q.options) : q.options })),
    [level, region.id],
  );
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [firstTry, setFirstTry] = useState(0);
  const [finished, setFinished] = useState(false);
  const [learning, setLearning] = useState(true);
  const points = useMemo(() => learnFor(level, questions), [level, questions]);
  const started = useRef(Date.now());
  const feedback = useRef<HTMLDivElement>(null);
  const q = questions[at];
  const solved = !!q && picked.includes(q.answer);
  const last = picked[picked.length - 1];
  const total = questions.length;
  const stars = starsFor(firstTry, total);

  useEffect(() => {
    if (last) feedback.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [last, at]);

  function pick(id: string) {
    if (!q || solved || picked.includes(id)) return;
    const ok = id === q.answer;
    if (ok && picked.length === 0) setFirstTry((n) => n + 1);
    setPicked((list) => [...list, id]);
    sfx(ok ? "ok" : "bad", muted);
  }
  function next() {
    if (at < total - 1) {
      setAt(at + 1);
      setPicked([]);
      window.scrollTo(0, 0);
      return;
    }
    setFinished(true);
    window.scrollTo(0, 0);
  }
  function leave() {
    sfx("fanfare", muted);
    onDone({
      stars,
      score: firstTry * 100,
      correct: firstTry,
      total,
      ms: Date.now() - started.current,
      at: new Date().toISOString(),
    });
  }
  function replay() {
    setAt(0);
    setPicked([]);
    setFirstTry(0);
    setFinished(false);
    setLearning(true);
  }

  const lastLevel = index === region.levels.length - 1;

  return (
    <div className="quiz">
      <header className="q-head">
        <button type="button" className="btn btn-text q-back" onClick={onExit}>
          ← {region.title}
        </button>
        <div className="q-progress" aria-label={finished ? "Level done" : `Question ${at + 1} of ${total}`}>
          <span className="q-count">{learning ? "Learn" : finished ? "Done" : `${at + 1} / ${total}`}</span>
          <span className="q-bar">
            <i style={{ width: `${learning ? 0 : ((finished ? total : at + (solved ? 1 : 0)) / total) * 100}%` }} />
          </span>
        </div>
        <button
          type="button"
          className={`q-sound ${game.save.mute ? "off" : ""}`}
          aria-label={game.save.mute ? "Sound off. Turn on" : "Sound on. Turn off"}
          aria-pressed={!game.save.mute}
          onClick={() => game.setMute(!game.save.mute)}
        >
          {game.save.mute ? "Sound off" : "Sound on"}
        </button>
      </header>

      <main className="q-main">
        <p className="eyebrow">
          {region.title} · Level {index + 1} · {level.title}
        </p>

        {learning ? (
          <section className="q-learn">
            <h1 className="q-title">{level.title}</h1>
            <p className="q-context">Read this first. The quiz asks about these points.</p>
            <ol className="q-points">
              {points.map((point) => (
                <li key={point.text}>
                  <p>{point.text}</p>
                  <span className="tag">{point.source}</span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="btn btn-primary q-start"
              onClick={() => {
                setLearning(false);
                started.current = Date.now();
                window.scrollTo(0, 0);
              }}
            >
              Start quiz · {total} {total === 1 ? "question" : "questions"} →
            </button>
          </section>
        ) : finished ? (
          <section className="q-end" aria-live="polite">
            {game.save.character && <Sprite character={game.save.character} className="q-pal hop" label="" />}
            <p className="q-stars" aria-label={`${stars} of 3 stars`}>
              {[1, 2, 3].map((n) => (
                <span key={n} className={n <= stars ? "on" : ""}>
                  ★
                </span>
              ))}
            </p>
            <h1 className="q-title">
              {firstTry === total ? "Perfect run!" : firstTry / total >= 0.6 ? "Level cleared" : "Level done"}
            </h1>
            <p className="q-score">
              {firstTry} of {total} right on the first try
            </p>
            <p className="q-rule">3★ all right first try · 2★ at least 60% · 1★ finished</p>
            <div className="q-actions">
              <button type="button" className="btn btn-text" onClick={replay}>
                Learn and play again
              </button>
              <button type="button" className="btn btn-primary" onClick={leave}>
                {lastLevel ? "Finish the island →" : "Next level →"}
              </button>
            </div>
          </section>
        ) : (
          q && (
            <QuestionCard
              key={q.id}
              q={q}
              picked={picked}
              solved={solved}
              last={last}
              isLast={at === total - 1}
              feedbackRef={feedback}
              onPick={pick}
              onNext={next}
            />
          )
        )}

      </main>
    </div>
  );
}

function QuestionCard({
  q,
  picked,
  solved,
  last,
  isLast,
  feedbackRef,
  onPick,
  onNext,
}: {
  q: Question;
  picked: string[];
  solved: boolean;
  last: string | undefined;
  isLast: boolean;
  feedbackRef: React.RefObject<HTMLDivElement | null>;
  onPick: (id: string) => void;
  onNext: () => void;
}) {
  const shown = last ? whyFor(q, last) : null;
  const ok = last === q.answer;
  return (
    <section className="q-card">
      {q.context && <p className="q-context">{q.context}</p>}
      <h1 className="q-title">{q.prompt}</h1>
      <div className="q-options">
        {q.options.map((option, i) => {
          const state = option.id === q.answer && solved ? "good" : picked.includes(option.id) ? "bad" : solved ? "dim" : "";
          return (
            <button
              type="button"
              key={option.id}
              className={`opt ${state}`}
              disabled={solved || picked.includes(option.id)}
              onClick={() => onPick(option.id)}
            >
              <span className="key" aria-hidden="true">
                {String.fromCharCode(65 + i)}
              </span>
              {option.label}
            </button>
          );
        })}
      </div>
      <div ref={feedbackRef} className="q-feedback-slot" aria-live="polite">
        {last && (
          <div className={`q-feedback ${ok ? "good" : "bad"}`} key={last}>
            <strong>{ok ? "Correct!" : "Not quite. Try another answer."}</strong>
            {shown && <p>{shown.why}</p>}
            {shown && <span className="tag">{shown.source}</span>}
            {ok && (
              <button type="button" className="btn btn-primary q-next" onClick={onNext}>
                {isLast ? "See result" : "Next question →"}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
