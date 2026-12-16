import { useEffect, useRef, type CSSProperties } from "react";
import { paintPet, type Character } from "../avatar";
import ART from "./art.json";

type Art = {
  icons: Record<string, string[]>;
  islands: Record<string, string[]>;
  islePal: Record<string, string>;
  isles: Record<string, { grass: string; shade: string; landmark: string }>;
};
const A = ART as Art;

export type IconName =
  | "back" | "next" | "sound-on" | "sound-off" | "lock" | "star" | "heart" | "check" | "cross" | "clock" | "page"
  | "up" | "down" | "flag" | "sparkle" | "edit" | "key" | "download" | "replay" | "play" | "map" | "home";

/** Single-colour pixel icon (fill = currentColor). */
export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const rows = A.icons[name];
  const w = rows[0].length;
  const h = rows.length;
  return (
    <span className={`ico ${className}`}>
      <svg viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
        {rows.flatMap((row, y) =>
          [...row].map((ch, x) => (ch === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)),
        )}
      </svg>
    </span>
  );
}

/** The player's pet drawn on a pixel canvas. Size it with CSS (width/height). */
export function Pet({
  pet,
  className = "",
  style,
  crop,
  label,
}: {
  pet: Character;
  className?: string;
  style?: CSSProperties;
  crop?: [number, number, number, number];
  label?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify([pet, crop]);
  useEffect(() => {
    if (ref.current) paintPet(ref.current, pet, crop);
    // the serialized key covers pet and crop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return (
    <canvas
      ref={ref}
      className={`px ${className}`}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}

/** Island art keys in the design. */
export type IsleKey = "vibe" | "agentic" | "linkedin" | "isle4" | "isle5" | "isle6" | "soon";

export function Isle({ isle, className = "" }: { isle: IsleKey; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const rows = A.islands[isle];
    const spec = A.isles[isle];
    const pal: Record<string, string> = { ...A.islePal, G: spec.grass, H: spec.shade };
    canvas.width = 48;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 48, 32);
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const c = row[x];
        if (c !== ".") {
          ctx.fillStyle = pal[c];
          ctx.fillRect(x, y, 1, 1);
        }
      }
    });
  }, [isle]);
  return <canvas ref={ref} className={`px ${className}`} aria-hidden="true" />;
}

export function Stars({ n, max = 3 }: { n: number; max?: number }) {
  return (
    <span className="stars ink" role="img" aria-label={`${n} of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <Icon key={i} name="star" className={i < n ? "on" : ""} />
      ))}
    </span>
  );
}

/** Lecture page tag, e.g. "Lecture pp. 4, 7". */
export function SourceTag({ source }: { source: string }) {
  return (
    <span className="tag">
      <Icon name="page" />
      {source}
    </span>
  );
}
