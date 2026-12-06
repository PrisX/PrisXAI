"use client";

import { useRef, useState } from "react";
import { scribble } from "@/lib/brush";
import { useVisibleLoop } from "@/lib/useVisibleLoop";
import { Brush } from "./Art";
import { MatrixCanvas } from "./MatrixCanvas";
import styles from "./Pipeline.module.css";

const MODELS = [
  {
    name: "MPR Aria",
    task: "When notes happen.",
    body: "Hears the track through 200 Hz short-window transients, Mel-Band-RoFormer clean vocals, four stems, CQT-HPSS and MuQ, predicting a 13-channel onset prior and chorus climax curve.",
    hue: "var(--ray-3)",
  },
  {
    name: "MPR Cadence",
    task: "What and where, for two hands.",
    body: "Turns each onset into a tap, hold, slide, touch or break on a button or sensor, tracking both hands as it writes.",
    hue: "var(--ray-1)",
  },
  {
    name: "MPR Sonata",
    task: "Both, with 88-dim hand vision.",
    body: "In MPR 3.0 Maestro, Embodied Sonata 3.0 (98.6M) tracks an 88-dim hand comfort & 2D screen canvas at every token, supporting both Locked Precision and Expressive Joint rhythm modes.",
    hue: "var(--ray-4)",
  },
];

type Line = { text: string; model: number; cmd?: boolean };

const SESSION: Line[] = [
  { text: "$ mpr aria-4.1 --song track.flac", model: 0, cmd: true },
  { text: "  audio         200Hz transients + RoFormer + CQT + MuQ", model: 0 },
  { text: "  onsets        4.1 + 4.0 v2 ensemble (0.7644 pure F1)", model: 0 },
  { text: "$ mpr cadence --onsets aria.out", model: 1, cmd: true },
  { text: "  notes         tap hold slide touch break", model: 1 },
  { text: "  hands         two tracked, inner-ring rules on", model: 1 },
  { text: "$ mpr sonata-3.0 --model mpr-3.0", model: 2, cmd: true },
  { text: "  decoder       98.6M flagship, 88-dim HandCanvasV2", model: 2 },
  { text: "  controls      Gold Precision (Locked/Joint + Era/Charter)", model: 2 },
  { text: "→ maidata.txt", model: -1 },
];
const STARTS = SESSION.map((_, n) => SESSION.slice(0, n).reduce((sum, l) => sum + l.text.length + 1, 0));
const TOTAL = STARTS[STARTS.length - 1] + SESSION[SESSION.length - 1].text.length;
const CHAR_MS = 24;
const HOLD_CHARS = 140;

const SCRIBBLE = scribble(6, 50, 22, 3);

export function Pipeline() {
  const ref = useRef<HTMLPreElement>(null);
  const [shown, setShown] = useState(TOTAL);
  const startedAt = useRef<number | null>(null);

  useVisibleLoop(
    ref,
    (now) => {
      if (startedAt.current === null) startedAt.current = now;
      const chars = Math.floor((now - startedAt.current) / CHAR_MS);
      if (chars > TOTAL + HOLD_CHARS) startedAt.current = now;
      const next = Math.min(TOTAL, chars);
      setShown((prev) => (prev === next ? prev : next));
    },
    () => setShown(TOTAL),
  );

  let typing = SESSION.length - 1;
  while (typing > 0 && STARTS[typing] > shown) typing--;
  const done = shown >= TOTAL;
  const active = done ? -1 : SESSION[typing].model;

  return (
    <div className={styles.layout}>
      <ol className={styles.models}>
        {MODELS.map((m, i) => (
          <li key={m.name} className={styles.model} data-active={active === i || undefined} style={{ ["--hue" as string]: m.hue }}>
            <span className={styles.led} aria-hidden="true" />
            <h3 className={styles.name}>
              <span className="hl-lead">{m.name}</span> <span className="hl-rest">{m.task}</span>
            </h3>
            <p className={styles.body}>{m.body}</p>
          </li>
        ))}
      </ol>

      <figure className={styles.collage} data-reveal="clip">
        <div className={styles.block} aria-hidden="true" />
        <div className={`${styles.plate} graph-paper`}>
          <MatrixCanvas
            variant="panel"
            className={styles.canvas}
            label="Illustration: a maimai ring drawn in characters; coloured notes run out to the eight buttons."
          />
        </div>
        <pre ref={ref} className={styles.term} aria-label="Illustrative command-line session running Aria, Cadence and Sonata">
          <code>
            {SESSION.map((line, n) => {
              const left = shown - STARTS[n];
              const take = Math.max(0, Math.min(line.text.length, left));
              const caret = !done && n === typing;
              return (
                <span key={n} className={styles.line} data-cmd={line.cmd || undefined} data-out={line.model < 0 || undefined}>
                  {line.text.slice(0, take)}
                  {caret && <span className={styles.caret} />}
                  {"\n"}
                </span>
              );
            })}
          </code>
        </pre>
        <svg className={styles.scribble} viewBox="0 0 120 60" aria-hidden="true">
          <Brush points={SCRIBBLE} width={4.6} />
        </svg>
        <figcaption className={`fig ${styles.caption}`}>
          An illustrative session. Not model output.
        </figcaption>
      </figure>
    </div>
  );
}
