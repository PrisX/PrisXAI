import type { Point } from "./ring";

const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * A variable-width brush stroke along a centreline, as one filled SVG path. The width swells from a
 * pressed start to a thin, lifted tail, so the mark reads as a marker stroke, not a wobbling line.
 */
export function brushPath(points: Point[], width: number): string {
  const n = points.length;
  const left: Point[] = [];
  const right: Point[] = [];
  for (let i = 0; i < n; i++) {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(n - 1, i + 1)];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const t = i / (n - 1);
    // Press in quickly, hold, then lift off over the last third.
    const w = (width / 2) * Math.min(1, t * 9 + 0.25) * (t > 0.62 ? 1 - ((t - 0.62) / 0.38) * 0.82 : 1);
    const nx = (-dy / len) * w;
    const ny = (dx / len) * w;
    left.push({ x: points[i].x + nx, y: points[i].y + ny });
    right.push({ x: points[i].x - nx, y: points[i].y - ny });
  }
  const side = (pts: Point[]) => pts.map((p) => `${r1(p.x)} ${r1(p.y)}`).join("L");
  return `M${side(left)}L${side(right.reverse())}Z`;
}

/**
 * A looping cursive scribble, like a quick run of "e"s written with a marker: a prolate cycloid,
 * whose pen swings back further than it advances, so each turn closes into a loop.
 */
export function scribble(x: number, y: number, size: number, loops = 3): Point[] {
  const pts: Point[] = [];
  const steps = 40 * loops;
  for (let i = 0; i <= steps; i++) {
    const phase = (i / steps) * loops * Math.PI * 2;
    pts.push({
      x: x + size * (0.22 * phase - 0.42 * Math.sin(phase)),
      y: y - size * 0.38 * (1 - Math.cos(phase)) - (i / steps) * size * 0.12,
    });
  }
  // A short exit stroke, flicking up to the right.
  const last = pts[pts.length - 1];
  for (let i = 1; i <= 12; i++) {
    const t = i / 12;
    pts.push({ x: last.x + t * size * 0.75, y: last.y - t * t * size * 0.22 });
  }
  return pts;
}

/** A hand-drawn loop around a point, overshooting where it closes. */
export function ringMark(cx: number, cy: number, rx: number, ry: number): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= 80; i++) {
    const a = -2.2 + (i / 80) * Math.PI * 2.18;
    const k = 1 + 0.06 * Math.sin(a * 1.5);
    pts.push({ x: cx + Math.cos(a) * rx * k, y: cy + Math.sin(a) * ry * k });
  }
  return pts;
}
