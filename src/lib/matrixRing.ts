import { buttonAngle, BUTTON_HUE } from "./ring";

type Spawn = { b: number; brk: boolean };
type Note = Spawn & { t0: number };
type Burst = { b: number; t0: number };

/** One row per step; tokens are buttons, "5b" is a break, two tokens make a double. */
function parsePattern(rows: string[]): Spawn[][] {
  return rows.map((row) =>
    row
      .split(/\s+/)
      .filter(Boolean)
      .map((tok) => ({ b: Number(tok[0]), brk: tok.endsWith("b") })),
  );
}

export type MatrixOptions = {
  /** Cell size in CSS px; one character per cell. */
  cell: number;
  /** Ring centre, as fractions of the canvas. */
  cx: number;
  cy: number;
  /** Ring radius as a fraction of the shorter canvas side. */
  fit: number;
  /** Opacity of the loose characters filling the field. */
  field: number;
  stepMs: number;
  travelMs: number;
  pattern: string[];
  /** Radius of a note head, in cells; a break is 0.7 cells wider. */
  note: number;
  /** A pointer lens that brightens the characters under it. */
  lens: boolean;
};

const CHARS = "12345678hb-/,<>^vpqszw12345678";
const TRAIL = 0.3;
/** Share of the lane over which a new note fades in, scrambling characters as it resolves. */
const FADE = 0.28;
const BURST_MS = 520;
const INTRO_MS = 1500;
const LENS = 96;
/** Frozen moment for reduced motion: [button, distance along the lane]. */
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

const easeOut = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/**
 * A maimai ring drawn as a field of simai characters. The still structure (rim, buttons, judgement
 * line, lanes) is painted once to an offscreen canvas; each frame copies it and repaints only the
 * cells that are lit: notes and their trails, button hits, the pointer lens, and a few flickering
 * characters.
 */
export class MatrixRing {
  private ctx: CanvasRenderingContext2D;
  private base = document.createElement("canvas");
  private bctx = this.base.getContext("2d")!;
  private pattern: Spawn[][];
  private font = "monospace";
  /** The paper colour the characters are drawn in, read from the page's `--fg` token. */
  private ink = "#ece7dc";
  private w = 0;
  private h = 0;
  private cols = 0;
  private rows = 0;
  private cx = 0;
  private cy = 0;
  private r = 0;
  private alpha = new Float32Array(0);
  private char = new Uint8Array(0);
  private button = new Uint8Array(0);
  private litA = new Float32Array(0);
  private litHue = new Uint8Array(0);
  private litChar = new Int16Array(0);
  private touched: number[] = [];
  private notes: Note[] = [];
  private bursts: Burst[] = [];
  private flash = new Float32Array(9);
  private step = 0;
  private nextStep = 0;
  private started = 0;
  private last = 0;
  private raf = 0;
  private running = false;
  private stoppedAt = 0;
  private pointer: { x: number; y: number } | null = null;
  private seed = 7;

  constructor(
    private canvas: HTMLCanvasElement,
    private o: MatrixOptions,
  ) {
    this.ctx = canvas.getContext("2d")!;
    this.pattern = parsePattern(o.pattern);
    const style = getComputedStyle(canvas);
    const family = style.getPropertyValue("--font-mono").trim();
    if (family) this.font = family;
    const ink = style.getPropertyValue("--fg").trim();
    if (ink) this.ink = ink;
  }

  private rnd() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }

  /** Re-measures the canvas and repaints the still structure. */
  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.w = rect.width;
    this.h = rect.height;
    if (!this.w || !this.h) return;
    for (const c of [this.canvas, this.base]) {
      c.width = Math.round(this.w * dpr);
      c.height = Math.round(this.h * dpr);
    }
    for (const c of [this.ctx, this.bctx]) {
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.font = `${this.o.cell * 0.9}px ${this.font}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
    }
    this.build();
    if (!this.running) this.renderStill();
  }

  private build() {
    const { cell, field } = this.o;
    this.cols = Math.ceil(this.w / cell);
    this.rows = Math.ceil(this.h / cell);
    const n = this.cols * this.rows;
    this.alpha = new Float32Array(n);
    this.char = new Uint8Array(n);
    this.button = new Uint8Array(n);
    this.litA = new Float32Array(n);
    this.litHue = new Uint8Array(n);
    this.litChar = new Int16Array(n).fill(-1);
    this.cx = this.w * this.o.cx;
    this.cy = this.h * this.o.cy;
    this.r = Math.min(this.w, this.h) * this.o.fit;
    const { cx, cy, r } = this;
    const buttons = [1, 2, 3, 4, 5, 6, 7, 8].map((b) => {
      const a = buttonAngle(b);
      return { b, a, x: cx + r * 1.08 * Math.sin(a), y: cy - r * 1.08 * Math.cos(a) };
    });

    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const i = row * this.cols + col;
        const x = (col + 0.5) * cell;
        const y = (row + 0.5) * cell;
        const d = Math.hypot(x - cx, y - cy);
        const ang = Math.atan2(x - cx, cy - y);
        let a = this.rnd() < 0.55 ? field * (0.4 + this.rnd()) : 0;
        if (Math.abs(d - r * 1.13) < cell * 0.5) a = 0.8;
        else if (Math.abs(d - r * 1.08) < r * 0.05) a = 0.5;
        else if (Math.abs(d - r * 0.88) < cell * 0.5) a = 0.42;
        else if (d < r * 0.88 && d > r * 0.06) {
          for (const btn of buttons) {
            const da = Math.abs(Math.atan2(Math.sin(ang - btn.a), Math.cos(ang - btn.a)));
            if (da * d < cell * 0.5) a = Math.max(a, 0.16);
          }
        }
        for (const btn of buttons) {
          if (Math.hypot(x - btn.x, y - btn.y) < r * 0.075 + cell * 0.2) {
            a = 1;
            this.button[i] = btn.b;
          }
        }
        this.alpha[i] = a;
        this.char[i] = Math.floor(this.rnd() * CHARS.length);
      }
    }

    const b = this.bctx;
    b.clearRect(0, 0, this.w, this.h);
    b.fillStyle = this.ink;
    for (let i = 0; i < n; i++) this.paintBase(i);
  }

  private paintBase(i: number) {
    const a = this.alpha[i];
    if (a < 0.03) return;
    const { cell } = this.o;
    const x = ((i % this.cols) + 0.5) * cell;
    const y = (Math.floor(i / this.cols) + 0.5) * cell;
    this.bctx.globalAlpha = a;
    this.bctx.fillText(CHARS[this.char[i]], x, y);
  }

  setPointer(x: number | null, y = 0) {
    this.pointer = x === null ? null : { x, y };
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    // Resume where it paused: shift every clock by the pause, so notes in flight don't all land at once.
    if (this.stoppedAt) {
      const gap = this.last - this.stoppedAt;
      for (const n of this.notes) n.t0 += gap;
      for (const b of this.bursts) b.t0 += gap;
      this.nextStep += gap;
      if (this.started) this.started += gap;
    }
    this.nextStep = Math.max(this.nextStep, this.last);
    const loop = (now: number) => {
      if (!this.running) return;
      this.frame(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    if (this.running) this.stoppedAt = performance.now();
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  /** One frozen frame with notes in flight, for reduced motion and before the loop starts. */
  renderStill() {
    if (!this.w) return;
    this.ctx.clearRect(0, 0, this.w, this.h);
    this.ctx.globalAlpha = 1;
    this.ctx.drawImage(this.base, 0, 0, this.w, this.h);
    for (const [b, k] of STILL) this.litNote(b, k, false);
    this.flush();
  }

  private lane(b: number, k: number) {
    const a = buttonAngle(b);
    const d = this.r * 0.88 * k;
    return { x: this.cx + d * Math.sin(a), y: this.cy - d * Math.cos(a), a };
  }

  private light(col: number, row: number, a: number, hue: number, ch = -1) {
    if (col < 0 || row < 0 || col >= this.cols || row >= this.rows) return;
    const i = row * this.cols + col;
    if (a <= this.litA[i]) return;
    if (this.litA[i] === 0) this.touched.push(i);
    this.litA[i] = a;
    this.litHue[i] = hue;
    this.litChar[i] = ch;
  }

  /** Lights a note head at distance `k` along lane `b`, with its trail back toward the centre, at opacity `f`. */
  private litNote(b: number, k: number, brk: boolean, f = 1) {
    const { cell } = this.o;
    const head = this.lane(b, k);
    const tail = this.lane(b, Math.max(0.06, k - TRAIL));
    const reach = cell * (this.o.note + (brk ? 0.7 : 0));
    const width = cell * (0.3 + this.o.note * 0.2);
    const minC = Math.floor((Math.min(head.x, tail.x) - reach) / cell);
    const maxC = Math.ceil((Math.max(head.x, tail.x) + reach) / cell);
    const minR = Math.floor((Math.min(head.y, tail.y) - reach) / cell);
    const maxR = Math.ceil((Math.max(head.y, tail.y) + reach) / cell);
    const vx = tail.x - head.x;
    const vy = tail.y - head.y;
    const vv = vx * vx + vy * vy || 1;
    for (let row = minR; row <= maxR; row++) {
      for (let col = minC; col <= maxC; col++) {
        const x = (col + 0.5) * cell;
        const y = (row + 0.5) * cell;
        if (Math.hypot(x - head.x, y - head.y) < reach) {
          // While it fades in, some head cells still show a random character.
          const ch = this.rnd() < f ? (brk ? CHARS.indexOf("b") : b - 1) : Math.floor(this.rnd() * CHARS.length);
          this.light(col, row, f, b, ch);
          continue;
        }
        const t = ((x - head.x) * vx + (y - head.y) * vy) / vv;
        if (t <= 0 || t >= 1) continue;
        if (Math.hypot(x - (head.x + t * vx), y - (head.y + t * vy)) < width) {
          this.light(col, row, 0.85 * (1 - t) * f, b);
        }
      }
    }
  }

  private litButton(b: number, f: number) {
    const { cell } = this.o;
    const p = this.lane(b, 1.08 / 0.88);
    const span = Math.ceil((this.r * 0.075) / cell) + 1;
    const c0 = Math.floor(p.x / cell);
    const r0 = Math.floor(p.y / cell);
    for (let row = r0 - span; row <= r0 + span; row++) {
      for (let col = c0 - span; col <= c0 + span; col++) {
        if (col < 0 || row < 0 || col >= this.cols || row >= this.rows) continue;
        if (this.button[row * this.cols + col] === b) this.light(col, row, 0.35 + 0.65 * f, b);
      }
    }
  }

  private litBurst(b: number, e: number) {
    const { cell } = this.o;
    const p = this.lane(b, 1.08 / 0.88);
    const rad = this.r * 0.08 + e * this.r * 0.24;
    const span = Math.ceil(rad / cell) + 1;
    const c0 = Math.floor(p.x / cell);
    const r0 = Math.floor(p.y / cell);
    for (let row = r0 - span; row <= r0 + span; row++) {
      for (let col = c0 - span; col <= c0 + span; col++) {
        const x = (col + 0.5) * cell;
        const y = (row + 0.5) * cell;
        if (Math.abs(Math.hypot(x - p.x, y - p.y) - rad) < cell * 0.55) this.light(col, row, (1 - e) * 0.9, b);
      }
    }
  }

  private litLens() {
    if (!this.o.lens || !this.pointer) return;
    const { cell } = this.o;
    const { x: px, y: py } = this.pointer;
    const span = Math.ceil(LENS / cell);
    const c0 = Math.floor(px / cell);
    const r0 = Math.floor(py / cell);
    for (let row = r0 - span; row <= r0 + span; row++) {
      for (let col = c0 - span; col <= c0 + span; col++) {
        if (col < 0 || row < 0 || col >= this.cols || row >= this.rows) continue;
        const i = row * this.cols + col;
        const d = Math.hypot((col + 0.5) * cell - px, (row + 0.5) * cell - py);
        if (d > LENS || this.alpha[i] < 0.03) continue;
        const boost = (1 - d / LENS) ** 1.5;
        this.light(col, row, Math.min(1, this.alpha[i] + 0.6 * boost), 0);
      }
    }
  }

  /** Paints every lit cell over the copied base, then clears the lit set. */
  private flush() {
    const { ctx } = this;
    const { cell } = this.o;
    for (const i of this.touched) {
      const x = ((i % this.cols) + 0.5) * cell;
      const y = (Math.floor(i / this.cols) + 0.5) * cell;
      ctx.clearRect(x - cell / 2, y - cell / 2, cell, cell);
      ctx.globalAlpha = this.litA[i];
      ctx.fillStyle = this.litHue[i] ? BUTTON_HUE[this.litHue[i]] : this.ink;
      const ch = this.litChar[i];
      ctx.fillText(CHARS[ch >= 0 ? ch : this.char[i]], x, y);
      this.litA[i] = 0;
      this.litChar[i] = -1;
    }
    this.touched.length = 0;
    ctx.globalAlpha = 1;
  }

  private frame(now: number) {
    if (!this.w) return;
    if (!this.started) this.started = now;
    const dt = Math.min(64, now - this.last);
    this.last = now;
    const { stepMs, travelMs, cell } = this.o;

    while (now >= this.nextStep) {
      for (const s of this.pattern[this.step % this.pattern.length]) this.notes.push({ ...s, t0: this.nextStep });
      this.step++;
      this.nextStep += stepMs;
    }

    // Flicker: a few characters change each frame, and settle into the base.
    const flicks = Math.max(3, Math.round(this.alpha.length * 0.0025));
    this.bctx.fillStyle = this.ink;
    for (let k = 0; k < flicks; k++) {
      const i = Math.floor(this.rnd() * this.alpha.length);
      if (this.alpha[i] < 0.03 || this.button[i]) continue;
      this.char[i] = Math.floor(this.rnd() * CHARS.length);
      const x = ((i % this.cols) + 0.5) * cell;
      const y = (Math.floor(i / this.cols) + 0.5) * cell;
      this.bctx.clearRect(x - cell / 2, y - cell / 2, cell, cell);
      this.paintBase(i);
    }

    const { ctx } = this;
    ctx.clearRect(0, 0, this.w, this.h);
    const intro = (now - this.started) / INTRO_MS;
    if (intro < 1) {
      // The ring resolves outward from the centre behind a front of bright characters.
      const reach = easeOut(intro) * Math.hypot(this.w, this.h) * 0.75;
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.cx, this.cy, reach, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(this.base, 0, 0, this.w, this.h);
      ctx.restore();
      for (let i = 0; i < this.alpha.length; i++) {
        const col = i % this.cols;
        const row = Math.floor(i / this.cols);
        const d = Math.hypot((col + 0.5) * cell - this.cx, (row + 0.5) * cell - this.cy);
        if (Math.abs(d - reach) < cell * 1.5 && this.rnd() < 0.6) this.light(col, row, 0.7, 0);
      }
    } else {
      ctx.drawImage(this.base, 0, 0, this.w, this.h);
    }

    this.litLens();

    const live: Note[] = [];
    // Notes fade in after the ring has resolved, instead of appearing all at once.
    const gate = smooth((intro - 0.45) / 0.45);
    for (const note of this.notes) {
      const k = 0.1 + ((now - note.t0) / travelMs) * 0.9;
      if (k >= 1) {
        // Notes that land while still hidden by the intro don't burst.
        if (gate > 0.5) {
          this.flash[note.b] = 1;
          this.bursts.push({ b: note.b, t0: now });
        }
        continue;
      }
      live.push(note);
      const f = smooth((k - 0.1) / FADE) * gate;
      if (f > 0.02) this.litNote(note.b, k, note.brk, f);
    }
    this.notes = live;

    for (let b = 1; b <= 8; b++) {
      if (this.flash[b] < 0.02) continue;
      this.litButton(b, this.flash[b]);
      this.flash[b] *= Math.exp(-dt / 160);
    }
    this.bursts = this.bursts.filter((burst) => {
      const e = (now - burst.t0) / BURST_MS;
      if (e >= 1) return false;
      this.litBurst(burst.b, easeOut(e));
      return true;
    });

    this.flush();
  }
}
