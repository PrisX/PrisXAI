import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode, type SVGProps } from "react";
import { Plate, type Motif } from "@/components/Art";
import type { Tone } from "./commitments";
import { BUTTON_HUE, buttonAngle } from "./ring";

/** Social preview cards, rendered once at build time. Colours mirror the tokens in globals.css; keep them in step. */
export const OG_SIZE = { width: 1200, height: 630 };

const BG = "#0d0d0c";
const FG = "#ece7dc";
const FG2 = "#a8a296";
const FG3 = "#8f897d";
const TONE_HEX: Record<Tone, string> = {
  moss: "#6f9a6a",
  saffron: "#e3b54a",
  sky: "#7fa7c9",
  coral: "#d9785f",
  lilac: "#a99bd6",
};

async function fonts() {
  const file = (name: string) => readFile(path.join(process.cwd(), "assets", "og", name));
  const [sans, sansBold, serif, mono] = await Promise.all([
    file("hanken-grotesk-latin-400-normal.woff"),
    file("hanken-grotesk-latin-600-normal.woff"),
    file("lora-latin-400-normal.woff"),
    file("jetbrains-mono-latin-500-normal.woff"),
  ]);
  return [
    { name: "Sans", data: sans, weight: 400 as const, style: "normal" as const },
    { name: "Sans", data: sansBold, weight: 600 as const, style: "normal" as const },
    { name: "Serif", data: serif, weight: 400 as const, style: "normal" as const },
    { name: "Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

/** "Pris", the grid X at cap height, then "AI" in the quieter colour, as in the header. */
function Mark({ size }: { size: number }) {
  const gap = Math.max(1, Math.round(size * 0.04));
  const cell = Math.round((size * 0.7 - gap * 4) / 5);
  const box = cell * 5 + gap * 4;
  return (
    <div style={{ display: "flex", alignItems: "center", fontSize: size, fontWeight: 600, color: FG, letterSpacing: "-0.02em" }}>
      <span>Pris</span>
      <svg width={box} height={box} viewBox={`0 0 ${box} ${box}`} style={{ marginLeft: size * 0.04 }}>
        {Array.from({ length: 25 }, (_, i) => {
          const r = Math.floor(i / 5);
          const c = i % 5;
          const on = r === c || r === 4 - c;
          return (
            <rect key={i} x={c * (cell + gap)} y={r * (cell + gap)} width={cell} height={cell} fill={FG} fillOpacity={on ? 1 : 0.14} />
          );
        })}
      </svg>
      <span style={{ marginLeft: size * 0.28, fontWeight: 400, color: FG2 }}>AI</span>
    </div>
  );
}

const CHARS = "12345678hb-/,<>^vpqszw12345678";
/** The hero's frozen frame: [button, distance along the lane]. */
const STILL: [number, number][] = [
  [8, 0.92],
  [1, 0.66],
  [3, 0.8],
  [6, 0.46],
  [4, 0.3],
  [2, 0.56],
  [7, 0.18],
  [5, 0.72],
];

type Cell = { ch: string; a: number; hue?: string };

/** The hero's character ring as a grid, with the same structure as src/lib/matrixRing.ts. */
function asciiRing(cols: number, rows: number, cell: number): Cell[][] {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const w = cols * cell;
  const h = rows * cell;
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.4;
  const buttons = [1, 2, 3, 4, 5, 6, 7, 8].map((b) => {
    const a = buttonAngle(b);
    return { a, x: cx + r * 1.08 * Math.sin(a), y: cy - r * 1.08 * Math.cos(a) };
  });
  const lane = (b: number, k: number) => {
    const a = buttonAngle(b);
    return { x: cx + r * 0.88 * k * Math.sin(a), y: cy - r * 0.88 * k * Math.cos(a) };
  };

  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => {
      const x = (col + 0.5) * cell;
      const y = (row + 0.5) * cell;
      const d = Math.hypot(x - cx, y - cy);
      const ang = Math.atan2(x - cx, cy - y);
      let a = rnd() < 0.55 ? 0.09 * (0.4 + rnd()) : 0;
      if (Math.abs(d - r * 1.13) < cell * 0.5) a = 0.8;
      else if (Math.abs(d - r * 1.08) < r * 0.05) a = 0.5;
      else if (Math.abs(d - r * 0.88) < cell * 0.5) a = 0.42;
      else if (d < r * 0.88 && d > r * 0.06) {
        for (const btn of buttons) {
          const da = Math.abs(Math.atan2(Math.sin(ang - btn.a), Math.cos(ang - btn.a)));
          if (da * d < cell * 0.5) a = Math.max(a, 0.16);
        }
      }
      for (const btn of buttons) if (Math.hypot(x - btn.x, y - btn.y) < r * 0.075 + cell * 0.2) a = 1;
      const c: Cell = { ch: CHARS[Math.floor(rnd() * CHARS.length)], a };

      for (const [b, k] of STILL) {
        const head = lane(b, k);
        const tail = lane(b, Math.max(0.06, k - 0.3));
        if (Math.hypot(x - head.x, y - head.y) < cell * 2) return { ch: String(b), a: 1, hue: BUTTON_HUE[b] };
        const vx = tail.x - head.x;
        const vy = tail.y - head.y;
        const t = ((x - head.x) * vx + (y - head.y) * vy) / (vx * vx + vy * vy);
        if (t > 0 && t < 1 && Math.hypot(x - (head.x + t * vx), y - (head.y + t * vy)) < cell * 0.7) {
          const lit = 0.85 * (1 - t);
          if (lit > c.a) Object.assign(c, { a: lit, hue: BUTTON_HUE[b] });
        }
      }
      return c;
    }),
  );
}

function Ring({ cols, rows, cell }: { cols: number; rows: number; cell: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", fontFamily: "Mono", fontSize: cell * 0.9, lineHeight: 1 }}>
      {asciiRing(cols, rows, cell).map((line, i) => (
        <div key={i} style={{ display: "flex", height: cell }}>
          {line.map((c, j) => (
            <div
              key={j}
              style={{ display: "flex", width: cell, height: cell, alignItems: "center", justifyContent: "center", color: c.hue ?? FG, opacity: c.a }}
            >
              {c.a >= 0.03 ? c.ch : ""}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Satori accepts only intrinsic elements inside an `<svg>`, so call the plate's function components first. */
function intrinsic(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return node.map(intrinsic);
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode }>;
  if (typeof el.type === "function") return intrinsic((el.type as (props: object) => ReactNode)(el.props));
  if ((el.type as unknown) === Fragment) return intrinsic(el.props.children);
  return cloneElement(el, undefined, intrinsic(el.props.children));
}

/** An engraved plate from the site, with the ink set to the page ground. */
function OgPlate({ motif }: { motif: Motif }) {
  return cloneElement(intrinsic(<Plate motif={motif} id="og" />) as ReactElement<SVGProps<SVGSVGElement>>, {
    width: 416,
    height: 312,
    style: { color: BG },
  });
}

/** The site card: the hero line on the left, the character ring on the right. */
export async function siteImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: BG, fontFamily: "Sans", position: "relative" }}>
        <div style={{ display: "flex", position: "absolute", left: 640, top: 0 }}>
          <Ring cols={40} rows={42} cell={15} />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "absolute",
            left: 72,
            top: 64,
            bottom: 60,
            width: 500,
          }}
        >
          <Mark size={34} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 86, fontWeight: 600, color: FG, letterSpacing: "-0.035em", lineHeight: 1 }}>Intelligence,</div>
            <div style={{ fontFamily: "Serif", fontSize: 86, color: FG2, letterSpacing: "-0.02em", lineHeight: 1.15 }}>refracted.</div>
            <div style={{ marginTop: 28, fontSize: 25, lineHeight: 1.45, color: FG2, textWrap: "balance" }}>
              The research lab of PrisX. We build models for creative work, starting with rhythm games.
            </div>
          </div>
          <div style={{ fontFamily: "Mono", fontSize: 20, color: FG3 }}>prisx.tech</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

/** A page card: title and summary on the left, the page's colour block and plate on the right. */
export async function cardImage({
  title,
  summary,
  meta,
  motif,
  tone,
}: {
  title: string;
  summary: string;
  meta: string;
  motif: Motif;
  tone: Tone;
}) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: BG, fontFamily: "Sans", position: "relative" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "absolute",
            left: 712,
            top: 72,
            width: 416,
            height: 486,
            background: TONE_HEX[tone],
          }}
        >
          <OgPlate motif={motif} />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "absolute",
            left: 72,
            top: 64,
            bottom: 60,
            width: 580,
          }}
        >
          <Mark size={30} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 56, fontWeight: 600, color: FG, letterSpacing: "-0.03em", lineHeight: 1.08 }}>{title}</div>
            <div
              style={{
                display: "block",
                marginTop: 22,
                fontFamily: "Serif",
                fontSize: 26,
                lineHeight: 1.4,
                color: FG2,
                lineClamp: 3,
              }}
            >
              {summary}
            </div>
          </div>
          <div style={{ fontFamily: "Mono", fontSize: 20, color: FG3 }}>{meta}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}
