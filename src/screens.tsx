import { useCallback, useEffect, useState } from "react";
import { ANIMALS, D, defaultCharacter, type Character } from "./avatar";
import { downloadCard, todayLabel } from "./card";
import { findRegion, playable, regions, type Region } from "./content";
import { Icon, Isle, Pet, Stars, type IsleKey } from "./pixel/Pixel";
import { adminPasscode, endpoint, fetchRemote } from "./results";
import { useGame } from "./store";
import { levelKey, type LogEntry } from "./storage";

/* ---------------------------------------------------------------- helpers */

/** Island art for each region (design/assets/island-*.svg). Cape.io uses the Island 4 art. */
export function isleKey(region: Region): IsleKey {
  if (region.locked) return "soon";
  return ({ vibe: "vibe", agentic: "agentic", linkedin: "linkedin", capeio: "isle4", tiktok: "isle5", mcsaatchi: "isle6" } as Record<string, IsleKey>)[region.id] ?? "soon";
}

export function levelStars(region: Region, levels: Record<string, { stars: number }>) {
  return region.levels.map((level) => levels[levelKey(region.id, level.id)]?.stars ?? 0);
}

/** The island and level to play next: the island you were last on, else the first one not cleared. */
export function nextUp(levels: Record<string, { stars: number }>, here: string) {
  const open = (r: Region) => r.levels.findIndex((l) => !levels[levelKey(r.id, l.id)]);
  const last = playable.find((r) => r.id === here);
  const region = last && open(last) !== -1 ? last : playable.find((r) => open(r) !== -1) ?? last ?? playable[0];
  const index = Math.max(0, open(region));
  return { region, index, allDone: open(region) === -1 };
}

function TopBar({ onBack, onEdit }: { onBack?: () => void; onEdit: () => void }) {
  const game = useGame();
  const pet = game.save.character ?? defaultCharacter();
  return (
    <div className="topbar">
      {onBack && (
        <button type="button" className="btn icon" aria-label="Back" onClick={onBack}>
          <Icon name="back" />
        </button>
      )}
      <div className="me">
        <Pet pet={pet} />
        <span>
          <b>{pet.name}</b>
          <small>{game.stars} STARS</small>
        </span>
      </div>
      <button type="button" className="btn icon" aria-label="Edit pal" onClick={onEdit}>
        <Icon name="edit" />
      </button>
    </div>
  );
}

/* ---------------------------------------------------------------- creator */

const CROPS: Record<string, [number, number, number, number]> = {
  animal: [0, 0, 32, 31],
  top: [4, 27, 24, 15],
  bottom: [6, 36, 20, 14],
  shoes: [6, 40, 20, 12],
  acc: [0, 3, 32, 40],
};
const TSIZE: Record<string, number> = { animal: 2, top: 3, bottom: 3, shoes: 3, acc: 2 };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
type Tab = "animal" | "look" | "top" | "bottom" | "shoes" | "acc" | "fur";
const TABS: [Tab, string][] = [
  ["animal", "Animal"],
  ["look", "Girl / Boy"],
  ["top", "Top"],
  ["bottom", "Bottom"],
  ["shoes", "Shoes"],
  ["acc", "Extra"],
  ["fur", "Fur"],
];

export function Creator({
  initial,
  startsOver,
  onDone,
  onCancel,
}: {
  initial: Character | null;
  /** True when this pal replaces a player who already has progress. */
  startsOver: boolean;
  onDone: (character: Character) => void;
  onCancel: () => void;
}) {
  const [pet, setPet] = useState<Character>(initial ?? defaultCharacter());
  const [tab, setTab] = useState<Tab>("animal");
  const ok = pet.name.trim().length > 0 && pet.name.trim().length <= 20;
  const set = (patch: Partial<Character>) => setPet((p) => ({ ...p, ...patch }));

  function tiles(field: "animal" | "top" | "bottom" | "shoes" | "acc", keys: string[], label: (k: string) => string) {
    const crop = CROPS[field];
    const size = TSIZE[field];
    return (
      <div className="tiles">
        {keys.map((k) => (
          <button
            type="button"
            key={k}
            className="tile"
            aria-pressed={pet[field] === k}
            onClick={() => set({ [field]: k } as Partial<Character>)}
          >
            <Pet pet={{ ...pet, [field]: k } as Character} crop={crop} style={{ width: crop[2] * size, height: crop[3] * size }} />
            <small>{label(k)}</small>
          </button>
        ))}
      </div>
    );
  }
  function swatches(field: "topc" | "botc" | "shoec" | "fur", keys: string[], color: (k: string) => string) {
    return (
      <div className="sw">
        {keys.map((k) => (
          <button
            type="button"
            key={k}
            title={k}
            aria-label={k}
            aria-pressed={pet[field] === k}
            style={{ background: color(k) }}
            onClick={() => set({ [field]: k } as Partial<Character>)}
          />
        ))}
      </div>
    );
  }

  let pane = null;
  if (tab === "animal")
    pane = (
      <>
        <div className="lbl">Pick an animal</div>
        <div style={{ height: 8 }} />
        {tiles("animal", ANIMALS, cap)}
      </>
    );
  if (tab === "look")
    pane = (
      <>
        <div className="lbl">Girl or boy</div>
        <div style={{ display: "flex", gap: 10, margin: "8px 0 16px" }}>
          {(["girl", "boy"] as const).map((g) => (
            <button type="button" key={g} className={`btn ${pet.gender === g ? "primary" : ""}`} aria-pressed={pet.gender === g} onClick={() => set({ gender: g })}>
              {cap(g)}
            </button>
          ))}
        </div>
        <div className="lbl">Ready outfits · one tap, whole outfit</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          {D.looks.map(({ name, ...look }) => (
            <button type="button" key={name} className="btn" style={{ minHeight: 40, padding: "6px 10px", fontSize: 15 }} onClick={() => set(look)}>
              {name}
            </button>
          ))}
        </div>
      </>
    );
  if (tab === "top")
    pane = (
      <>
        {tiles("top", Object.keys(D.tops), (k) => D.labels[k] ?? k)}
        <div className="lbl sw-label">Top colour · {pet.topc}</div>
        {swatches("topc", Object.keys(D.topc), (k) => D.topc[k][0])}
      </>
    );
  if (tab === "bottom")
    pane = (
      <>
        {tiles("bottom", Object.keys(D.bottoms), (k) => D.labels[k] ?? k)}
        <div className="lbl sw-label">Bottom colour · {pet.botc}</div>
        {swatches("botc", Object.keys(D.botc), (k) => D.botc[k][0])}
      </>
    );
  if (tab === "shoes")
    pane = (
      <>
        {tiles("shoes", Object.keys(D.shoes), (k) => D.labels[k] ?? k)}
        <div className="lbl sw-label">Shoe colour · {pet.shoec}</div>
        {swatches("shoec", Object.keys(D.shoec), (k) => `linear-gradient(${D.shoec[k][0]} 60%,${D.shoec[k][1]} 60%)`)}
      </>
    );
  if (tab === "acc") pane = tiles("acc", Object.keys(D.accs), (k) => D.labels[k] ?? cap(k));
  if (tab === "fur")
    pane = (
      <>
        <div className="lbl">Fur · {cap(pet.fur)}</div>
        {swatches("fur", Object.keys(D.fur), (k) => D.fur[k].f)}
      </>
    );

  return (
    <div className="screen creator">
      <div className="creator-grid">
        <div className="preview">
          <span className="namebox">{pet.name.trim() || "NAME ME"}</span>
          <span className="spark" style={{ right: "16%", top: "20%" }} />
          <Pet pet={pet} label="Your pal preview" />
        </div>
        <div className="scroll" style={{ background: "var(--white)" }}>
          <div className="tabs" role="tablist">
            {TABS.map(([k, t]) => (
              <button type="button" key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
                {t}
              </button>
            ))}
          </div>
          <div className="picker">{pane}</div>
          {startsOver && <p className="notice">This starts a new game for a new player. The stars and levels saved on this device will be cleared.</p>}
          <div className="field">
            <label className="lbl" htmlFor="nm">
              Name
            </label>
            <input id="nm" maxLength={20} value={pet.name} placeholder="Your name" onChange={(e) => set({ name: e.target.value })} />
          </div>
        </div>
      </div>
      <div className="cta-bar">
        <button type="button" className="btn icon" aria-label="Back" onClick={onCancel}>
          <Icon name="back" />
        </button>
        <span className="cta-hint">{ok ? "Looking good!" : "Give your pal a name first"}</span>
        <button
          type="button"
          className="btn primary"
          disabled={!ok}
          onClick={() => ok && onDone({ ...pet, name: pet.name.trim() })}
        >
          Start adventure
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- world map */

export function WorldMap({ onEdit, onOpen }: { onEdit: () => void; onOpen: (region: Region) => void }) {
  const game = useGame();
  const { levels, character } = game.save;
  if (!character) return null;
  const next = nextUp(levels, game.save.here);
  const maxStars = playable.length * 18;
  function open(region: Region) {
    if (region.locked) return;
    game.setHere(region.id);
    onOpen(region);
  }
  return (
    <div className="screen map">
      <TopBar onEdit={onEdit} />
      <div className="scroll">
        <div className="sea">
          <div className="map-title">
            <h1>WORLD MAP</h1>
            <span className="starcount">
              <Icon name="star" />
              {game.stars} / {maxStars}
            </span>
          </div>
          <div className="isles">
            {regions.map((r) => {
              const stars = levelStars(r, levels);
              const n = stars.reduce((a, b) => a + b, 0);
              const cleared = stars.filter(Boolean).length;
              const current = r.id === next.region.id;
              return (
                <button
                  type="button"
                  key={r.id}
                  className={`isle ${r.locked ? "locked" : ""} ${current ? "current" : ""}`}
                  disabled={r.locked}
                  aria-label={r.locked ? `${r.title}, coming soon` : `${r.title}, ${n} of ${r.levels.length * 3} stars`}
                  onClick={() => open(r)}
                >
                  <span className="banner">
                    <b>{r.title}</b>
                    <small>
                      {r.when}
                      {r.locked ? "" : ` · ${r.who}`}
                    </small>
                    {!r.locked && (
                      <span className="meter" aria-hidden="true">
                        {Array.from({ length: 6 }, (_, i) => (
                          <i key={i} className={i < cleared ? "on" : ""} />
                        ))}
                      </span>
                    )}
                  </span>
                  <Isle isle={isleKey(r)} />
                  {current && (
                    <>
                      <span className="here">YOU ARE HERE</span>
                      <Pet pet={character} className="walker" />
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="cta-bar">
        <span className="cta-hint">
          {next.allDone ? (
            "Every island is cleared."
          ) : (
            <>
              Next up:{" "}
              <b style={{ color: "var(--ink)" }}>
                {next.region.title} · Level {next.index + 1}
              </b>
            </>
          )}
        </span>
        <button type="button" className="btn primary" onClick={() => open(next.region)}>
          <Icon name="play" /> Continue
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- island path */

export function RegionPath({
  region,
  onMap,
  onEdit,
  onPlay,
  onCard,
}: {
  region: Region;
  onMap: () => void;
  onEdit: () => void;
  onPlay: (levelId: string) => void;
  onCard: () => void;
}) {
  const game = useGame();
  const stars = levelStars(region, game.save.levels);
  const cur = stars.findIndex((s) => !s);
  const allDone = cur === -1;
  const total = stars.reduce((a, b) => a + b, 0);
  const pet = game.save.character ?? defaultCharacter();
  return (
    <div className="screen path">
      <TopBar onBack={onMap} onEdit={onEdit} />
      <div className="scroll">
        <div className="path-layout">
          <div className="path-hero">
            <Isle isle={isleKey(region)} />
            <h1>{region.title}</h1>
            <p>
              {region.when} · {region.who} · {total} / {region.levels.length * 3} STARS
            </p>
            {region.role && <p className="role">{region.role}</p>}
            {region.gist && <p className="gist">{region.gist}</p>}
            {region.stats && region.stats.length > 0 && (
              <div className="stats">
                {region.stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <b>{stat.value}</b>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            )}
            {(region.intro || (region.glossary && region.glossary.length > 0)) && (
              <details className="words">
                <summary>About this session{region.glossary && region.glossary.length > 0 ? ` and ${region.glossary.length} key words` : ""}</summary>
                {region.intro && <p className="about">{region.intro}</p>}
                {region.glossary && region.glossary.length > 0 && (
                  <dl>
                    {region.glossary.map((g) => (
                      <div key={g.term}>
                        <dt>{g.term}</dt>
                        <dd>{g.meaning}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </details>
            )}
          </div>
          <div className="nodes">
            {region.levels.map((lv, i) => {
              const st = stars[i] ? "done" : i === cur ? "current" : "locked";
              const sub = st === "locked" ? "Locked" : st === "current" ? "Play now" : "Cleared";
              return (
                <button
                  type="button"
                  key={lv.id}
                  className={`node ${st}`}
                  disabled={st === "locked"}
                  aria-label={`Level ${i + 1}, ${lv.title}, ${st === "done" ? "cleared" : st === "current" ? "play now" : "locked"}`}
                  onClick={() => onPlay(lv.id)}
                >
                  <span className="num">{st === "locked" ? <Icon name="lock" /> : i + 1}</span>
                  <span className="t">
                    <b>{lv.title}</b>
                    <small>{sub}</small>
                  </span>
                  {st === "done" && <Stars n={stars[i]} />}
                  {st === "current" && <Pet pet={pet} className="walker" />}
                </button>
              );
            })}
            <button type="button" className={`node finish ${allDone ? "" : "locked"}`} disabled={!allDone} onClick={onCard}>
              <Icon name="flag" />
              <b>{allDone ? "Island cleared · see your card" : "Finish flag"}</b>
            </button>
          </div>
        </div>
      </div>
      {allDone ? (
        <div className="cta-bar">
          <span className="cta-hint">
            {total} of {region.levels.length * 3} stars
          </span>
          <button type="button" className="btn gold" onClick={onCard}>
            <Icon name="star" /> See island card
          </button>
        </div>
      ) : (
        <div className="cta-bar">
          <span className="cta-hint">
            Level {cur + 1} of {region.levels.length}
          </span>
          <button type="button" className="btn primary" onClick={() => onPlay(region.levels[cur].id)}>
            <Icon name="play" /> Play: {region.levels[cur].title}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- island cleared */

const CONFETTI = ["#FF2E93", "#FFD24A", "#FFFFFF", "#FF8CC6", "#B9E0FF"];

export function IslandClear({ region, party, onMap }: { region: Region; party: boolean; onMap: () => void }) {
  const game = useGame();
  const pet = game.save.character ?? defaultCharacter();
  const stars = levelStars(region, game.save.levels);
  const total = stars.reduce((a, b) => a + b, 0);
  return (
    <div className="screen clear">
      {party && (
        <div className="party" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                background: CONFETTI[i % 5],
                animationDelay: `${(i % 9) * 90}ms`,
                animationDuration: `${1100 + (i % 5) * 160}ms`,
              }}
            />
          ))}
        </div>
      )}
      <div className="scroll">
        <div className="head">
          <span className="kicker">
            {stars.filter(Boolean).length} OF {region.levels.length} LEVELS
          </span>
          <h1 style={{ marginTop: 10 }}>ISLAND CLEARED!</h1>
        </div>
        <div className="box scorecard">
          <div className="top">
            <Pet pet={pet} />
            <div>
              <small>GUEST SESSIONS QUEST</small>
              <b>{pet.name}</b>
              <small>
                {region.title} · {region.when} · {region.who}
              </small>
              {region.role && <small className="role">{region.role}</small>}
            </div>
          </div>
          <ol>
            {region.levels.map((lv, i) => (
              <li key={lv.id}>
                <span>
                  {i + 1}. {lv.title}
                </span>
                <Stars n={stars[i]} />
              </li>
            ))}
          </ol>
          <div className="foot">
            <span>{todayLabel()}</span>
            <b>
              <Icon name="star" /> {total} / {region.levels.length * 3}
            </b>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", maxWidth: 340 }}>
          <button type="button" className="btn primary block" onClick={() => downloadCard(pet, region, stars)}>
            <Icon name="download" /> Download card
          </button>
          <button type="button" className="btn block" onClick={onMap}>
            <Icon name="map" /> Back to the map
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- admin + sprite sheet */

export function Admin() {
  const pass = adminPasscode();
  const [code, setCode] = useState("");
  const [open, setOpen] = useState(!pass);
  const [rows, setRows] = useState<LogEntry[]>([]);
  const [region, setRegion] = useState("all");
  const [note, setNote] = useState("");
  const game = useGame();
  useEffect(() => {
    if (!open) return;
    const logs = game.save.logs;
    if (!endpoint()) {
      setNote("The results backend is not configured.");
      setRows(logs);
      return;
    }
    void fetchRemote().then((remote) => {
      setRows(remote ?? logs);
      if (!remote) setNote("Could not reach the sheet. Showing this browser only.");
    });
  }, [open, game.save.logs]);
  if (pass && !open) {
    return (
      <main className="plain admin">
        <h1>Admin</h1>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (code === pass) setOpen(true);
            else setNote("Wrong passcode.");
          }}
        >
          <input
            type="password"
            value={code}
            aria-label="Passcode"
            onChange={(event) => setCode(event.target.value)}
          />
          <button className="btn primary" type="submit">
            Unlock
          </button>
        </form>
        {note && <p>{note}</p>}
      </main>
    );
  }
  const levels = rows.filter((row) => row.kind !== "region");
  const filtered = levels.filter((row) => region === "all" || row.region === region);
  const sorted = [...filtered].sort((a, b) => Number(b.score) - Number(a.score));
  const players = new Map<
    string,
    { key: string; name: string; runs: number; correct: number; total: number; score: number }
  >();
  for (const row of levels) {
    const key = row.name;
    const prev = players.get(key) ?? {
      key,
      name: row.name,
      runs: 0,
      correct: 0,
      total: 0,
      score: 0,
    };
    prev.runs += 1;
    prev.correct += Number(row.correct) || 0;
    prev.total += Number(row.total) || 0;
    prev.score += Number(row.score) || 0;
    players.set(key, prev);
  }
  return (
    <main className="plain admin">
      <h1>Admin</h1>
      {note && <p className="tag">{note}</p>}
      <label>
        Region
        <select value={region} onChange={(event) => setRegion(event.target.value)}>
          <option value="all">All</option>
          {playable.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </label>
      <h2>Leaderboard</h2>
      <table>
        <thead>
          <tr>
            <th>Player</th>
            <th>Runs</th>
            <th>Right</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {[...players.values()]
            .sort((a, b) => b.score - a.score)
            .map((player) => (
              <tr key={player.key}>
                <td>{player.name}</td>
                <td>{player.runs}</td>
                <td>
                  {player.correct}/{player.total}
                </td>
                <td>{player.score}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <h2>Runs</h2>
      <table>
        <thead>
          <tr>
            <th>When</th>
            <th>Name</th>
            <th>Pet</th>
            <th>Region</th>
            <th>Level</th>
            <th>Stars</th>
            <th>Score</th>
            <th>Right</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, index) => (
            <tr key={`${row.timestamp}-${index}`}>
              <td>{row.timestamp}</td>
              <td>{row.name}</td>
              <td>{row.pet}</td>
              <td>{row.region}</td>
              <td>{row.level}</td>
              <td>{row.stars}</td>
              <td>{row.score}</td>
              <td>
                {row.correct}/{row.total}
              </td>
              <td>{Math.round(Number(row.timeMs) / 1000)}s</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export function SpriteSheet() {
  return (
    <main className="plain">
      <h1>Pixel pets</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {ANIMALS.flatMap((animal) =>
          D.looks.map(({ name, ...look }) => (
            <figure key={animal + name} className="box" style={{ margin: 0, padding: 8, textAlign: "center" }}>
              <Pet pet={{ ...defaultCharacter(), ...look, animal, name }} style={{ width: 96, height: 156 }} label={`${animal} ${name}`} />
              <figcaption className="lbl">
                {animal} · {name}
              </figcaption>
            </figure>
          )),
        )}
      </div>
    </main>
  );
}

/* ---------------------------------------------------------------- routing */

export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const go = useCallback((to: string) => {
    window.history.pushState({}, "", to);
    setPath(window.location.pathname);
  }, []);
  return { path, go };
}

export function regionFrom(path: string) {
  const match = path.match(/^\/region\/([^/]+)(\/level\/[^/]+|\/card)?\/?$/);
  return match ? findRegion(match[1]) : undefined;
}

export function levelFrom(path: string, region: Region | undefined) {
  const match = path.match(/^\/region\/[^/]+\/level\/([^/]+)\/?$/);
  if (!match || !region) return undefined;
  return region.levels.find((level) => level.id === match[1]);
}

export function isCardPath(path: string) {
  return /^\/region\/[^/]+\/card\/?$/.test(path);
}
