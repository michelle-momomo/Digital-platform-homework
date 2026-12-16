import DRESS from "./pixel/dress.json";

/** The player's pixel pet. Data and drawing rules come from design/assets/pets.json and design/spec.md §3. */
export type Gender = "girl" | "boy";
export type Animal = "cat" | "dog" | "bunny";
export type Character = {
  name: string;
  studentId: string;
  animal: Animal;
  gender: Gender;
  top: string;
  topc: string;
  bottom: string;
  botc: string;
  shoes: string;
  shoec: string;
  acc: string;
  fur: string;
};
export type Look = Omit<Character, "name" | "studentId" | "animal" | "fur">;

type Px = [number, number, string];
type Dress = {
  W: number;
  H: number;
  base: Record<string, string>;
  fur: Record<string, Record<string, string>>;
  body: Px[];
  heads: Record<Animal, Px[]>;
  whiskers: Px[];
  lashes: Px[];
  brows: Px[];
  tops: Record<string, Px[]>;
  bottoms: Record<string, Px[]>;
  shoes: Record<string, Px[]>;
  accs: Record<string, { when: "pre" | "post"; px: Px[] }>;
  topc: Record<string, [string, string, string]>;
  botc: Record<string, [string, string]>;
  shoec: Record<string, [string, string]>;
  labels: Record<string, string>;
  looks: ({ name: string } & Look)[];
};
export const D = DRESS as unknown as Dress;
export const ANIMALS: Animal[] = ["cat", "dog", "bunny"];

export function defaultCharacter(): Character {
  return {
    name: "",
    studentId: "",
    animal: "cat",
    gender: "girl",
    top: "halter",
    topc: "Hot pink",
    bottom: "denimmini",
    botc: "Light wash",
    shoes: "heels",
    shoec: "Hot pink",
    acc: "shades",
    fur: "cream",
  };
}

const isKey = (table: object, v: unknown): v is string => typeof v === "string" && Object.prototype.hasOwnProperty.call(table, v);

/**
 * Read a saved character. A valid pet is kept as is. An old human pal (from before the
 * pets) cannot be converted: it becomes the default pet with the same name and student ID.
 */
export function sanitizeCharacter(value: unknown): Character | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  if (typeof v.name !== "string" || !v.name.trim() || v.name.trim().length > 20) return null;
  const name = v.name.trim();
  const studentId = typeof v.studentId === "string" ? v.studentId.trim().slice(0, 24) : "";
  const pet: Character = { ...defaultCharacter(), name, studentId };
  if (ANIMALS.includes(v.animal as Animal)) pet.animal = v.animal as Animal;
  else return pet; // old human pal
  if (v.gender === "girl" || v.gender === "boy") pet.gender = v.gender;
  if (isKey(D.tops, v.top)) pet.top = v.top;
  if (isKey(D.topc, v.topc)) pet.topc = v.topc;
  if (isKey(D.bottoms, v.bottom)) pet.bottom = v.bottom;
  if (isKey(D.botc, v.botc)) pet.botc = v.botc;
  if (isKey(D.shoes, v.shoes)) pet.shoes = v.shoes;
  if (isKey(D.shoec, v.shoec)) pet.shoec = v.shoec;
  if (isKey(D.accs, v.acc)) pet.acc = v.acc;
  if (isKey(D.fur, v.fur)) pet.fur = v.fur;
  return pet;
}

/* ---------- drawing (port of compose / ppal in design/prototype.html) ---------- */
const PW = D.W;
const PH = D.H;
const RIM = new Set("fFcCbBEsS");
type Grid = (string | null)[][];
const grid = (): Grid => Array.from({ length: PH }, () => Array(PW).fill(null));
function draw(g: Grid, px: Px[]) {
  for (const [x, y, c] of px) g[y][x] = c;
}
function outline(g: Grid): Grid {
  const o = g.map((r) => r.slice());
  for (let y = 0; y < PH; y++)
    for (let x = 0; x < PW; x++) {
      if (g[y][x]) continue;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const v = g[y + dy]?.[x + dx];
        if (v && v !== "h") {
          o[y][x] = "o";
          break;
        }
      }
    }
  return o;
}

/** Layer order from the spec: body, bottom, top, shoes, head, acc(pre), outline, whiskers, rim light, lashes/brows, acc(post). */
export function compose(s: Character): Grid {
  let g = grid();
  draw(g, D.body);
  draw(g, D.bottoms[s.bottom]);
  draw(g, D.tops[s.top]);
  draw(g, D.shoes[s.shoes]);
  draw(g, D.heads[s.animal]);
  const acc = D.accs[s.acc];
  if (acc.when === "pre") draw(g, acc.px);
  g = outline(g);
  if (s.animal === "cat") draw(g, D.whiskers);
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (RIM.has(g[y][x] ?? "") && g[y][x + 1] === "o") g[y][x] = "r";
  draw(g, s.gender === "girl" ? D.lashes : D.brows);
  if (acc.when === "post" && acc.px.length) {
    let a = grid();
    draw(a, acc.px);
    a = outline(a);
    for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (a[y][x]) g[y][x] = a[y][x];
  }
  return g;
}

export function palette(s: Character): Record<string, string> {
  const t = D.topc[s.topc];
  const b = D.botc[s.botc];
  const sh = D.shoec[s.shoec];
  return { ...D.base, ...D.fur[s.fur], c: t[0], C: t[1], a: t[2], b: b[0], B: b[1], s: sh[0], S: sh[1] };
}

/** Paint the pet onto a canvas, one art pixel per canvas pixel. crop = [x, y, w, h]. */
export function paintPet(canvas: HTMLCanvasElement, s: Character, crop?: [number, number, number, number]) {
  const g = compose(s);
  const p = palette(s);
  const [x0, y0, w, h] = crop ?? [0, 0, PW, PH];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, w, h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const c = g[y + y0]?.[x + x0];
      if (c) {
        ctx.fillStyle = p[c] ?? "#f0f";
        ctx.fillRect(x, y, 1, 1);
      }
    }
}
