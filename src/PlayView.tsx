import { useEffect, useMemo, useRef, useState } from "react";
import { defaultCharacter } from "./avatar";
import type { Level, Region } from "./content";
import { Icon, Pet, SourceTag } from "./pixel/Pixel";
import { learnCards, toQuestions, whyFor, type Question } from "./quiz";
import { useGame } from "./store";
import type { LevelResult } from "./storage";

type PlayProps = {
  region: Region;
  level: Level;
  index: number;
  /** Back to the island path. */
  onExit: () => void;
  /** Called once when the last question is answered. */
  onSave: (result: LevelResult) => void;
  /** Next level, or the island card after the last level. */
  onNext: () => void;
};

/** Reading time after a right answer: longer explanations stay on screen longer (2 to 7 seconds). */
const pauseFor = (why: string) => Math.min(7000, Math.max(2000, 1500 + why.length * 45));

function shuffle<T>(items: T[]) {
  // Fisher-Yates
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Stars as in design/spec.md §4.6: 1 finish, 2 all or 60%+ right first try, 3 all right first try in time. */
export function rateRun(first: number, total: number, ms: number, limitMs: number) {
  const perfect = total > 0 && first === total;
  const partial = total > 0 && first / total >= 0.6;
  const fast = ms <= limitMs;
  const stars = (perfect && fast ? 3 : perfect || partial ? 2 : 1) as 1 | 2 | 3;
  return { stars, perfect, partial, fast, score: first * 100 + (perfect && fast ? 50 : 0) };
}

/**
 * One level: a learn page with the key points, then one tap question at a time.
 * A wrong pick stays red and says "Not quite."; a right pick shows the explanation and
 * moves on by itself. Only right-on-the-first-try answers count for stars.
 */
export function PlayView({ region, level, index, onExit, onSave, onNext }: PlayProps) {
  const game = useGame();
  const pet = game.save.character ?? defaultCharacter();
  const questions = useMemo(
    // Two-way choices (True/False, two groups) keep their order; the rest are shuffled.
    () => toQuestions(level, region.id).map((q) => ({ ...q, options: q.options.length > 2 ? shuffle(q.options) : q.options })),
    [level, region.id],
  );
  const cards = useMemo(() => learnCards(level, questions), [level, questions]);
  const [card, setCard] = useState(0);
  const onLastCard = card >= cards.length - 1;
  const total = questions.length;
  const [phase, setPhase] = useState<"learn" | "quiz" | "done">("learn");
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [results, setResults] = useState<("ok" | "fixed")[]>([]);
  const [startedAt, setStartedAt] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const q = questions[at];
  const solved = !!q && picked.includes(q.answer);
  const first = results.filter((r) => r === "ok").length;
  const limit = level.limitMs;

  // the clock runs only during the quiz
  useEffect(() => {
    if (phase !== "quiz") return;
    const id = window.setInterval(() => setElapsed(Date.now() - startedAt), 250);
    return () => window.clearInterval(id);
  }, [phase, startedAt]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function start() {
    window.clearTimeout(timer.current);
    setPhase("quiz");
    setAt(0);
    setPicked([]);
    setResults([]);
    setStartedAt(Date.now());
    setElapsed(0);
  }

  function advance(nextResults: ("ok" | "fixed")[]) {
    window.clearTimeout(timer.current);
    if (at < total - 1) {
      setAt(at + 1);
      setPicked([]);
      return;
    }
    const ms = Date.now() - startedAt;
    setElapsed(ms);
    setPhase("done");
    const okCount = nextResults.filter((r) => r === "ok").length;
    const rated = rateRun(okCount, total, ms, limit);
    onSave({ stars: rated.stars, score: rated.score, correct: okCount, total, ms, at: new Date().toISOString() });
  }

  function pick(id: string) {
    if (!q || solved || picked.includes(id) || phase !== "quiz") return;
    const ok = id === q.answer;
    setPicked((list) => [...list, id]);
    if (!ok) return;
    const nextResults = [...results, picked.length === 0 ? ("ok" as const) : ("fixed" as const)];
    setResults(nextResults);
    timer.current = window.setTimeout(() => advance(nextResults), pauseFor(q.why));
  }
  function skipWait() {
    advance(results);
  }

  const lastLevel = index === region.levels.length - 1;
  const leftSec = Math.ceil((limit - elapsed) / 1000);
  const over = leftSec <= 0;
  let streak = 0;
  for (let i = results.length - 1; i >= 0 && results[i] === "ok"; i--) streak++;

  return (
    <div className="screen play">
      <div className="hdr">
        <button type="button" className="btn icon" aria-label="Back to the island" onClick={onExit}>
          <Icon name="back" />
        </button>
        <div className="where">
          <small>
            {region.title} · {index + 1}/{region.levels.length}
          </small>
          <b>{level.title}</b>
        </div>
        {phase !== "learn" && (
          <div className={`timer ${over ? "over" : ""}`} role="timer" aria-label={over ? "Time's up" : `${leftSec} seconds left`}>
            <span>
              <Icon name="clock" />
              {over ? "Time's up" : `${leftSec}s`}
            </span>
            <span className="bar">
              <i style={{ width: `${Math.max(0, (1 - elapsed / limit) * 100)}%` }} />
            </span>
          </div>
        )}
      </div>

      {phase !== "learn" && (
        <div className="trail" aria-label={`${results.length} of ${total} done`}>
          {questions.map((item, i) => {
            const cls = results[i] === "ok" ? "ok" : results[i] === "fixed" ? "fixed" : i === results.length ? "now" : "";
            const here = i === Math.min(phase === "done" ? total - 1 : at, total - 1);
            return (
              <span key={item.id} className={`stone ${cls}`}>
                <i />
                {here && (
                  <>
                    <Pet key={`pet-${i}`} pet={pet} className="pet" />
                    {streak >= 3 && phase === "quiz" && (
                      <span key={`combo-${streak}`} className="combo">
                        {streak} IN A ROW!
                      </span>
                    )}
                  </>
                )}
              </span>
            );
          })}
          <span className="goal">
            <Icon name="flag" />
          </span>
        </div>
      )}

      <div className={`qwrap ${phase === "learn" ? "learn-wrap" : ""}`}>
        {phase === "learn" ? (
          <>
            {level.learn?.coach && card === 0 && (
              <div className="coach">
                <Pet pet={pet} className="coach-pet" />
                <p>
                  <b>{region.who.split(" and ")[0]}:</b> {level.learn.coach}
                </p>
              </div>
            )}
            <div className="ctx learn-ctx">
              Learn first · card {card + 1} of {cards.length}
            </div>
            <div key={card} className={`lcard ${cards[card].remember ? "remember" : ""} ${cards[card].body ? "" : "lone"}`}>
              {cards[card].tag && <span className={`ltag tag-${cards[card].tag!.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{cards[card].tag}</span>}
              <h2>{cards[card].title}</h2>
              {cards[card].body && <p>{cards[card].body}</p>}
              {cards[card].source && <small className="lsource">Source: {cards[card].source}</small>}
            </div>
            <div className="ldots" aria-hidden="true">
              {cards.map((_, i) => (
                <i key={i} className={i === card ? "on" : i < card ? "seen" : ""} />
              ))}
            </div>
          </>
        ) : (
          q && <QuestionView key={q.id} q={q} picked={picked} solved={solved} onPick={pick} onSkip={skipWait} />
        )}
      </div>

      {phase === "learn" && (
        <div className="cta-bar">
          <span className="cta-hint">
            {onLastCard
              ? `${total} ${total === 1 ? "question" : "questions"} · ${Math.round(limit / 1000)}s for the 3rd star`
              : "Press Next to continue"}
          </span>
          {card > 0 && (
            <button type="button" className="btn" onClick={() => setCard(card - 1)}>
              <Icon name="back" /> Back
            </button>
          )}
          {onLastCard ? (
            <button type="button" className="btn primary" onClick={start}>
              <Icon name="play" /> Start quiz
            </button>
          ) : (
            <button type="button" className="btn primary" onClick={() => setCard(card + 1)}>
              Next <Icon name="next" />
            </button>
          )}
        </div>
      )}

      {phase === "done" && (
        <ResultSheet
          region={region}
          index={index}
          first={first}
          total={total}
          ms={elapsed}
          limitMs={limit}
          lastLevel={lastLevel}
          onNext={onNext}
          onReplay={start}
          onIsland={onExit}
        />
      )}
    </div>
  );
}

function QuestionView({
  q,
  picked,
  solved,
  onPick,
  onSkip,
}: {
  q: Question;
  picked: string[];
  solved: boolean;
  onPick: (id: string) => void;
  onSkip: () => void;
}) {
  const last = picked[picked.length - 1];
  const shown = solved ? whyFor(q, q.answer) : null;
  return (
    <>
      <div className="qcard">
        <div className="ctx">{q.context ?? "Pick one"}</div>
        <h2>{q.prompt}</h2>
      </div>
      <div className="opts">
        {q.options.map((option, i) => {
          const isRight = solved && option.id === q.answer;
          const isWrong = picked.includes(option.id) && option.id !== q.answer;
          const isLastWrong = isWrong && option.id === last && !solved;
          const cls = isRight ? "right" : isWrong ? (isLastWrong ? "wrong" : "wrong used") : solved ? "dim" : "";
          return (
            <div key={option.id} style={{ display: "contents" }}>
              <button
                type="button"
                className={`opt ${cls}`}
                disabled={isRight || isWrong || solved}
                aria-label={`${option.label}${isRight ? ", right" : isWrong ? ", wrong" : ""}`}
                onClick={() => onPick(option.id)}
              >
                <span className="key">{"ABCDEF"[i]}</span>
                {option.label}
                {isRight && <Icon name="check" className="mark" />}
                {isWrong && <Icon name="cross" className="mark" />}
              </button>
              {isLastWrong && (
                <div className="why bad" role="status">
                  <div className="head">
                    <Icon name="cross" />
                    Not quite.
                  </div>
                  <div className="row">
                    <span className="fix">Pick another answer.</span>
                  </div>
                </div>
              )}
              {isRight && shown && (
                <div className="why good" role="status" ref={(el) => el?.scrollIntoView({ block: "nearest", behavior: "smooth" })}>
                  <div className="head">
                    <Icon name="check" />
                    {picked.length === 1 ? "Right on the first try!" : "Fixed it."}
                  </div>
                  <p>{shown.why}</p>
                  <div className="row">
                    <SourceTag source={shown.source} />
                    <button type="button" className="skip" onClick={onSkip}>
                      Next now
                    </button>
                  </div>
                  <div className="autobar" style={{ ["--dur" as string]: `${pauseFor(shown.why)}ms` }}>
                    <i />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

function ResultSheet({
  region,
  index,
  first,
  total,
  ms,
  limitMs,
  lastLevel,
  onNext,
  onReplay,
  onIsland,
}: {
  region: Region;
  index: number;
  first: number;
  total: number;
  ms: number;
  limitMs: number;
  lastLevel: boolean;
  onNext: () => void;
  onReplay: () => void;
  onIsland: () => void;
}) {
  const s = rateRun(first, total, ms, limitMs);
  const head = ["", "LEVEL CLEARED", "NICE WORK", "PERFECT RUN"][s.stars];
  const sub =
    total === 1
      ? first
        ? "Right on the first try"
        : "Fixed after a wrong try"
      : first === total
        ? `All ${total} right on the first try`
        : `${first} of ${total} right on the first try`;
  const lines: [string, boolean][] = [
    ["Finish the level", true],
    ["60%+ right first try", s.perfect || s.partial],
    ["All right first try, in time", s.stars === 3],
  ];
  return (
    <>
      <div className="scrim" />
      <div className="sheet" role="dialog" aria-label="Level result">
        <span className="badge">
          {region.title} · LEVEL {index + 1}
        </span>
        <h2>{head}</h2>
        <p className="sub">{sub}</p>
        <div className="bigstars">
          {lines.map(([text, on], i) => (
            <div key={text} className={on ? "on" : "off"} style={{ ["--i" as string]: i }}>
              <Icon name="star" />
              <small>{text}</small>
            </div>
          ))}
        </div>
        <div className="stats">
          <div>
            <small>First try</small>
            <b>
              {first} / {total}
            </b>
          </div>
          <div>
            <small>Time</small>
            <b>
              {Math.round(ms / 1000)}s <span style={{ fontSize: 15, color: "var(--ink-soft)" }}>/ {Math.round(limitMs / 1000)}s</span>
            </b>
          </div>
        </div>
        <div className="acts">
          <button type="button" className="btn primary" onClick={onNext}>
            {lastLevel ? (
              <>
                <Icon name="star" /> Island cleared!
              </>
            ) : (
              <>
                Next level <Icon name="next" />
              </>
            )}
          </button>
          <button type="button" className="btn" onClick={onReplay}>
            <Icon name="replay" /> Replay
          </button>
          <button type="button" className="btn" onClick={onIsland}>
            <Icon name="map" /> Island
          </button>
        </div>
      </div>
    </>
  );
}
