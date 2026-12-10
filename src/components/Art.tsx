import { brushPath } from "@/lib/brush";
import { onRing, round, type Point } from "@/lib/ring";

/**
 * Engraved plates drawn in one ink (`currentColor`) on a flat colour block or on graph paper.
 * Every motif uses a 320×240 view box.
 */

export type Motif =
  | "ring"
  | "prism"
  | "wave"
  | "lanes"
  | "bars"
  | "eclipse"
  | "hands"
  | "simai"
  | "plan"
  | "split"
  | "dots"
  | "arms"
  | "curve"
  | "slide"
  | "choreo"
  | "dialogue";

const INK = "currentColor";

/** Deterministic noise so server and client draw the same plate. */
function noise(i: number, salt = 1) {
  const s = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

/** Two hatch tones: an open diagonal and a denser cross-direction for the shadow side. */
export function Hatch({ id }: { id: string }) {
  return (
    <>
      <pattern id={`${id}-h`} width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <line x1="0" y1="0" x2="0" y2="4.5" stroke={INK} strokeWidth="0.8" />
      </pattern>
      <pattern id={`${id}-d`} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-52)">
        <line x1="0" y1="0" x2="0" y2="3" stroke={INK} strokeWidth="0.7" />
      </pattern>
    </>
  );
}

export function Brush({ points, width, className }: { points: Point[]; width: number; className?: string }) {
  return <path d={brushPath(points, width)} className={className} fill="currentColor" />;
}

function Ring({ id }: { id: string }) {
  const c = { x: 160, y: 124 };
  return (
    <g>
      <mask id={`${id}-m`}>
        <circle cx={c.x} cy={c.y} r="92" fill="#fff" />
        <circle cx={c.x - 22} cy={c.y - 18} r="88" fill="#000" />
      </mask>
      <circle cx={c.x} cy={c.y} r="92" fill={`url(#${id}-h)`} mask={`url(#${id}-m)`} />
      <circle cx={c.x} cy={c.y} r="92" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx={c.x} cy={c.y} r="70" fill="none" stroke={INK} strokeWidth="1" />
      {[1, 2, 3, 4, 5, 6, 7, 8].map((b) => {
        const p = onRing(c, 82, b);
        const lane = onRing(c, 70, b);
        return (
          <g key={b}>
            <line x1={c.x} y1={c.y} x2={round(lane.x)} y2={round(lane.y)} stroke={INK} strokeWidth="0.5" strokeDasharray="1.5 3" />
            <rect
              x="-9"
              y="-3"
              width="18"
              height="6"
              rx="3"
              fill={INK}
              transform={`translate(${round(p.x)} ${round(p.y)}) rotate(${22.5 + 45 * (b - 1)})`}
            />
          </g>
        );
      })}
      {[
        [2, 52],
        [5, 34],
        [7, 60],
        [3, 22],
      ].map(([b, r]) => {
        const p = onRing(c, r, b);
        return <circle key={b} cx={round(p.x)} cy={round(p.y)} r="6" fill="none" stroke={INK} strokeWidth="1.6" />;
      })}
    </g>
  );
}

function Prism({ id }: { id: string }) {
  return (
    <g>
      <line x1="0" y1="150" x2="118" y2="150" stroke={INK} strokeWidth="1.4" />
      <polygon points="150,62 96,176 204,176" fill={`url(#${id}-h)`} />
      <polygon points="150,62 96,176 150,176" fill={`url(#${id}-d)`} opacity="0.6" />
      <polygon points="150,62 96,176 204,176" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1="170" y1="128" x2="320" y2={62 + i * 18} stroke={INK} strokeWidth={1.6 - i * 0.12} />
      ))}
    </g>
  );
}

function Wave() {
  return (
    <g>
      <line x1="16" y1="120" x2="304" y2="120" stroke={INK} strokeWidth="0.6" />
      {Array.from({ length: 72 }, (_, i) => {
        const env = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.11 + 0.4));
        const h = (18 + noise(i) * 70) * env;
        return (
          <line
            key={i}
            x1={20 + i * 4}
            y1={round(120 - h)}
            x2={20 + i * 4}
            y2={round(120 + h)}
            stroke={INK}
            strokeWidth={i % 4 === 0 ? 1.6 : 0.9}
          />
        );
      })}
    </g>
  );
}

function Lanes() {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1="20" y1={40 + i * 22} x2="300" y2={40 + i * 22} stroke={INK} strokeWidth="0.7" />
      ))}
      {Array.from({ length: 15 }, (_, i) => (
        <line key={i} x1={20 + i * 20} y1="30" x2={20 + i * 20} y2="204" stroke={INK} strokeWidth={i % 4 === 0 ? 1 : 0.3} />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const lane = Math.floor(noise(i, 3) * 8);
        return <circle key={i} cx={30 + i * 22} cy={40 + lane * 22} r="6" fill="none" stroke={INK} strokeWidth="1.8" />;
      })}
      <rect x="196" y="105" width="60" height="6" rx="3" fill={INK} />
    </g>
  );
}

function Bars({ id }: { id: string }) {
  const pairs = [0.82, 0.86, 0.64, 0.5, 0.3, 0.38, 0.1, 0.42, 0.04, 0.4];
  return (
    <g>
      <line x1="20" y1="200" x2="300" y2="200" stroke={INK} strokeWidth="1.4" />
      {pairs.map((v, i) => {
        const x = 34 + i * 26 + (i % 2) * -8;
        const h = v * 150;
        return i % 2 === 0 ? (
          <rect key={i} x={x} y={200 - h} width="16" height={h} fill={`url(#${id}-d)`} stroke={INK} strokeWidth="1.2" />
        ) : (
          <rect key={i} x={x} y={200 - h} width="16" height={h} fill={INK} />
        );
      })}
    </g>
  );
}

function Eclipse({ id }: { id: string }) {
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={round(160 + Math.cos(a) * 74)}
            y1={round(120 + Math.sin(a) * 74)}
            x2={round(160 + Math.cos(a) * (104 + (i % 2) * 22))}
            y2={round(120 + Math.sin(a) * (104 + (i % 2) * 22))}
            stroke={INK}
            strokeWidth={i % 2 ? 0.8 : 1.6}
          />
        );
      })}
      <circle cx="160" cy="120" r="62" fill={`url(#${id}-d)`} />
      <circle cx="160" cy="120" r="62" fill="none" stroke={INK} strokeWidth="2.2" />
      <circle cx="178" cy="108" r="52" fill={INK} />
    </g>
  );
}

function Hands({ id }: { id: string }) {
  return (
    <g>
      <circle cx="160" cy="128" r="84" fill="none" stroke={INK} strokeWidth="1" />
      <path d="M96 74 Q60 128 96 182" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M224 74 Q260 128 224 182" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" opacity="0.35" />
      <rect x="142" y="110" width="36" height="36" fill={`url(#${id}-h)`} stroke={INK} strokeWidth="1.4" />
      <text x="62" y="134" fill={INK} fontSize="18" style={{ fontFamily: "var(--font-mono)" }}>
        L
      </text>
      <text x="248" y="134" fill={INK} fontSize="18" style={{ fontFamily: "var(--font-mono)" }}>
        R
      </text>
    </g>
  );
}

function Simai() {
  const lines = ["(150){8}1,8,2h[4:1],,", "7/3,{16}4,5,6,5,", "{8}1-5[4:1],,B2,C,", "8b/1b,,7,2,", "{16}3,4,5,6,7,8,"];
  return (
    <g fontSize="15" fill={INK} style={{ fontFamily: "var(--font-mono)" }}>
      {lines.map((l, i) => (
        <text key={i} x="26" y={58 + i * 28} opacity={1 - i * 0.14}>
          {l}
        </text>
      ))}
    </g>
  );
}

/** A flattened density plan under the official one: hatched area against a solid step line. */
function Plan({ id }: { id: string }) {
  const official = [0.3, 0.62, 0.4, 0.92, 0.48, 0.98];
  const generated = [0.5, 0.56, 0.52, 0.6, 0.55, 0.62];
  const step = (vals: number[]) =>
    vals.map((v, i) => `${i ? "L" : "M"}${24 + i * 46} ${round(200 - v * 150)}H${24 + (i + 1) * 46}`).join("");
  return (
    <g>
      <path d={`${step(generated)}V200H24Z`} fill={`url(#${id}-h)`} />
      <path d={step(generated)} fill="none" stroke={INK} strokeWidth="1" strokeDasharray="3 3" />
      <path d={step(official)} fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <line x1="20" y1="200" x2="300" y2="200" stroke={INK} strokeWidth="1.4" />
    </g>
  );
}

/** One circle cut in two: rhythm on the left, placement on the right. */
function Split({ id }: { id: string }) {
  return (
    <g>
      <clipPath id={`${id}-l`}>
        <rect x="70" y="20" width="90" height="200" />
      </clipPath>
      <g clipPath={`url(#${id}-l)`}>
        <circle cx="160" cy="120" r="88" fill={`url(#${id}-d)`} />
      </g>
      {Array.from({ length: 13 }, (_, i) => {
        const x = 84 + i * 6;
        const h = Math.sqrt(88 * 88 - (160 - x) ** 2) * (0.3 + 0.6 * noise(i, 5));
        return <line key={i} x1={x} y1={round(120 - h)} x2={x} y2={round(120 + h)} stroke={INK} strokeWidth={i % 4 === 0 ? 2 : 1} />;
      })}
      <circle cx="160" cy="120" r="88" fill="none" stroke={INK} strokeWidth="2.4" />
      <line x1="166" y1="24" x2="166" y2="216" stroke={INK} strokeWidth="1.4" />
      {[
        [196, 84],
        [222, 120],
        [190, 150],
        [214, 180],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="none" stroke={INK} strokeWidth="1.8" />
      ))}
    </g>
  );
}

/** Sixty sources as dots; the twelve points they agree on drawn heavy and joined. */
function Dots() {
  const pts = Array.from({ length: 60 }, (_, i) => ({ x: 24 + noise(i, 7) * 272, y: 24 + noise(i, 11) * 192 }));
  const strong = pts.slice(0, 12).sort((a, b) => a.x - b.x);
  return (
    <g>
      {pts.map((p, i) => (
        <circle key={i} cx={round(p.x)} cy={round(p.y)} r="2" fill={INK} opacity="0.7" />
      ))}
      <path d={strong.map((p, i) => `${i ? "L" : "M"}${round(p.x)} ${round(p.y)}`).join("")} fill="none" stroke={INK} strokeWidth="1" />
      {strong.map((p, i) => (
        <circle key={i} cx={round(p.x)} cy={round(p.y)} r="6" fill="none" stroke={INK} strokeWidth="1.8" />
      ))}
    </g>
  );
}

/** Two arms as straight lines from fixed shoulders, crossing over the ring. */
function Arms({ id }: { id: string }) {
  return (
    <g>
      <circle cx="160" cy="250" r="150" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="160" cy="250" r="128" fill="none" stroke={INK} strokeWidth="0.8" />
      <circle cx="104" cy="34" r="10" fill={`url(#${id}-h)`} stroke={INK} strokeWidth="1.6" />
      <circle cx="216" cy="34" r="10" fill={`url(#${id}-h)`} stroke={INK} strokeWidth="1.6" />
      <line x1="104" y1="34" x2="236" y2="150" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <line x1="216" y1="34" x2="92" y2="162" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity="0.4" />
      <circle cx="160" cy="92" r="16" fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="3 3" />
    </g>
  );
}

/** A distance that falls: a descending curve over a hatched area. */
function Curve({ id }: { id: string }) {
  const d = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    const y = 200 - 150 * (0.12 + 0.88 * Math.exp(-4.2 * t));
    return `${i ? "L" : "M"}${round(30 + t * 260)} ${round(y)}`;
  }).join("");
  return (
    <g>
      <path d={`${d}V200H30Z`} fill={`url(#${id}-h)`} />
      <path d={d} fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="30" y1="200" x2="296" y2="200" stroke={INK} strokeWidth="1.4" />
      <line x1="30" y1="40" x2="30" y2="200" stroke={INK} strokeWidth="1.4" />
      <circle cx="30" cy="50" r="6" fill={INK} />
      <circle cx="290" cy="181" r="6" fill="none" stroke={INK} strokeWidth="2" />
    </g>
  );
}

/** A slide: star at the start, dashed path along the ring to its end. */
function Slide() {
  const star = Array.from({ length: 10 }, (_, k) => {
    const r = k % 2 === 0 ? 20 : 8;
    const a = (k * Math.PI) / 5 - Math.PI / 2;
    return `${round(92 + r * Math.cos(a))},${round(72 + r * Math.sin(a))}`;
  }).join(" ");
  return (
    <g>
      <circle cx="160" cy="130" r="96" fill="none" stroke={INK} strokeWidth="0.8" />
      <path d="M104 86 A84 84 0 0 1 244 140" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      <polygon points={star} fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="246" cy="150" r="9" fill="none" stroke={INK} strokeWidth="2.4" />
    </g>
  );
}

/** MPR 2.5 (ChoreoBase v2): 17-sensor ring, 2-bar slide-first sweep, and two-hand L/R choreography. */
function Choreo({ id }: { id: string }) {
  const c = { x: 160, y: 120 };
  const starAt = (cx: number, cy: number, outer: number, inner: number) =>
    Array.from({ length: 10 }, (_, k) => {
      const r = k % 2 === 0 ? outer : inner;
      const a = (k * Math.PI) / 5 - Math.PI / 2;
      return `${round(cx + r * Math.cos(a))},${round(cy + r * Math.sin(a))}`;
    }).join(" ");

  const s1 = onRing(c, 74, 7);
  const e1 = onRing(c, 74, 3);
  const s2 = onRing(c, 74, 1);
  const e2 = onRing(c, 74, 5);
  const tR1 = onRing(c, 74, 2);
  const tR2 = onRing(c, 74, 4);
  const tL1 = onRing(c, 74, 6);

  // Inner 17-sensor octagon (B-zone boundary)
  const innerOct = [1, 2, 3, 4, 5, 6, 7, 8]
    .map((b) => {
      const p = onRing(c, 46, b);
      return `${round(p.x)},${round(p.y)}`;
    })
    .join(" ");

  return (
    <g>
      {/* Hatched slide sweep crescent between outer ring (r=86) and inner guide (r=58) */}
      <path
        d={`M ${round(s1.x)} ${round(s1.y)} A 74 74 0 0 1 ${round(e1.x)} ${round(e1.y)} L ${round(onRing(c, 52, 3).x)} ${round(onRing(c, 52, 3).y)} A 52 52 0 0 0 ${round(onRing(c, 52, 7).x)} ${round(onRing(c, 52, 7).y)} Z`}
        fill={`url(#${id}-h)`}
        opacity="0.85"
      />
      {/* Secondary lower sweep hatch */}
      <path
        d={`M ${round(s2.x)} ${round(s2.y)} Q ${c.x + 12} ${c.y + 42} ${round(e2.x)} ${round(e2.y)} L ${round(onRing(c, 54, 5).x)} ${round(onRing(c, 54, 5).y)} Q ${c.x + 4} ${c.y + 24} ${round(onRing(c, 54, 1).x)} ${round(onRing(c, 54, 1).y)} Z`}
        fill={`url(#${id}-d)`}
        opacity="0.45"
      />

      {/* Cabinet outer ring & 17-sensor inner geometry (A/B/C zones) */}
      <circle cx={c.x} cy={c.y} r="94" fill="none" stroke={INK} strokeWidth="2.2" />
      <circle cx={c.x} cy={c.y} r="74" fill="none" stroke={INK} strokeWidth="0.8" opacity="0.55" />
      <polygon points={innerOct} fill="none" stroke={INK} strokeWidth="0.9" strokeDasharray="2 3" opacity="0.65" />
      <circle cx={c.x} cy={c.y} r="14" fill={`url(#${id}-h)`} stroke={INK} strokeWidth="1.4" />
      <circle cx={c.x} cy={c.y} r="4.5" fill={INK} />

      {/* 8 arcade outer button capsules */}
      {[1, 2, 3, 4, 5, 6, 7, 8].map((b) => {
        const p = onRing(c, 94, b);
        const inner = onRing(c, 46, b);
        return (
          <g key={b}>
            <line
              x1={round(inner.x)}
              y1={round(inner.y)}
              x2={round(onRing(c, 84, b).x)}
              y2={round(onRing(c, 84, b).y)}
              stroke={INK}
              strokeWidth="0.55"
              strokeDasharray="1.5 3"
              opacity="0.5"
            />
            <rect
              x="-8"
              y="-2.6"
              width="16"
              height="5.2"
              rx="2.6"
              fill={INK}
              transform={`translate(${round(p.x)} ${round(p.y)}) rotate(${22.5 + 45 * (b - 1)})`}
            />
          </g>
        );
      })}

      {/* Primary Slide-First sweeping arc (Button 7 -> 3) */}
      <path
        d={`M ${round(s1.x)} ${round(s1.y)} A 74 74 0 0 1 ${round(e1.x)} ${round(e1.y)}`}
        fill="none"
        stroke={INK}
        strokeWidth="3.2"
        strokeDasharray="3 7"
        strokeLinecap="round"
      />
      {/* Counter-sweep curved slide (Button 1 -> 5) */}
      <path
        d={`M ${round(s2.x)} ${round(s2.y)} Q ${c.x + 8} ${c.y + 34} ${round(e2.x)} ${round(e2.y)}`}
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />

      {/* Star heads & slide endpoints */}
      <polygon points={starAt(s1.x, s1.y, 16, 6.8)} fill={INK} />
      <polygon points={starAt(s2.x, s2.y, 12, 5.2)} fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx={round(e1.x)} cy={round(e1.y)} r="8.5" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx={round(e1.x)} cy={round(e1.y)} r="3" fill={INK} />
      <circle cx={round(e2.x)} cy={round(e2.y)} r="6.5" fill="none" stroke={INK} strokeWidth="2" />

      {/* Explicit two-hand counter-tap nodes (6-frame clearance halo) */}
      {[tR1, tR2, tL1].map((pt, idx) => (
        <g key={idx}>
          <circle cx={round(pt.x)} cy={round(pt.y)} r="10.5" fill="none" stroke={INK} strokeWidth="0.9" strokeDasharray="2 2.5" />
          <circle cx={round(pt.x)} cy={round(pt.y)} r="5.5" fill={idx === 2 ? INK : "none"} stroke={INK} strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}

/** A visual-novel scene: two figures above a dialogue box with a name tab. */
function Dialogue({ id }: { id: string }) {
  return (
    <g>
      <circle cx="116" cy="74" r="30" fill={`url(#${id}-h)`} stroke={INK} strokeWidth="2" />
      <path d="M66 150 Q116 96 166 150" fill={`url(#${id}-h)`} stroke={INK} strokeWidth="2" />
      <circle cx="210" cy="82" r="24" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M170 150 Q210 108 250 150" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="22" y="146" width="276" height="74" rx="8" fill="none" stroke={INK} strokeWidth="2.4" />
      <rect x="36" y="134" width="74" height="22" rx="4" fill={INK} />
      {[170, 186, 202].map((y, i) => (
        <line key={y} x1="40" y1={y} x2={i === 2 ? 170 : 276} y2={y} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      ))}
    </g>
  );
}

/** A single engraved motif. With a label it is an image; without one it is decoration. */
export function Plate({ motif, id, label, className }: { motif: Motif; id: string; label?: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 240"
      preserveAspectRatio="xMidYMid meet"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <defs>
        <Hatch id={id} />
      </defs>
      {motif === "ring" && <Ring id={id} />}
      {motif === "prism" && <Prism id={id} />}
      {motif === "wave" && <Wave />}
      {motif === "lanes" && <Lanes />}
      {motif === "bars" && <Bars id={id} />}
      {motif === "eclipse" && <Eclipse id={id} />}
      {motif === "hands" && <Hands id={id} />}
      {motif === "simai" && <Simai />}
      {motif === "plan" && <Plan id={id} />}
      {motif === "split" && <Split id={id} />}
      {motif === "dots" && <Dots />}
      {motif === "arms" && <Arms id={id} />}
      {motif === "curve" && <Curve id={id} />}
      {motif === "slide" && <Slide />}
      {motif === "choreo" && <Choreo id={id} />}
      {motif === "dialogue" && <Dialogue id={id} />}
    </svg>
  );
}
