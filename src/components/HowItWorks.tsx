"use client";

import { useEffect, useRef, useState } from "react";
import { brushPath, ringMark } from "@/lib/brush";
import { hueColor, round } from "@/lib/ring";
import styles from "./HowItWorks.module.css";

/** Score sheet geometry: four bars of 16 columns across x 40→760. */
const X0 = 40;
const X1 = 760;
const COL = (X1 - X0) / 64;
const MIX_Y = 78;
const ONSET_Y = 262;
const LANE_Y = (b: number) => 300 + (b - 1) * 23;
const SIMAI_Y = 506;

/** Synthetic waveform, one engraved line per half column. */
const WAVE = Array.from({ length: 129 }, (_, i) => {
  const section = [0.42, 0.62, 0.5, 0.95][Math.min(3, Math.floor(i / 32))];
  const grain = 0.45 + 0.55 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23));
  const beat = i % 8 === 0 ? 0.3 : 0;
  return Math.min(1, section * grain + beat);
});

/** Four stems, as thinner traces under the mix. */
const STEMS = [0.6, 1.3, 2.1, 0.45].map((f, s) =>
  Array.from({ length: 65 }, (_, i) => 0.2 + 0.8 * Math.abs(Math.sin(i * f * 0.5 + s) * Math.cos(i * 0.21 * (s + 1)))),
);

const DENSITY = [0.35, 0.6, 0.5, 0.95];

/** Illustrative onsets: [column, button, kind]. */
const NOTES: [number, number, "tap" | "hold" | "break" | "slide"][] = [
  [0, 1, "tap"],
  [4, 8, "tap"],
  [8, 2, "hold"],
  [16, 7, "slide"],
  [20, 4, "tap"],
  [22, 5, "tap"],
  [24, 6, "tap"],
  [26, 5, "tap"],
  [32, 1, "hold"],
  [40, 2, "tap"],
  [44, 3, "tap"],
  [48, 8, "break"],
  [48, 1, "break"],
  [52, 7, "tap"],
  [54, 2, "tap"],
  [56, 3, "tap"],
  [57, 4, "tap"],
  [58, 5, "tap"],
  [59, 6, "tap"],
  [60, 7, "tap"],
  [61, 8, "tap"],
  [62, 1, "tap"],
  [63, 2, "tap"],
];
const nx = (c: number) => X0 + c * COL + COL / 2;

const SIMAI = "(150){8}1,8,2h[4:1],,7/3,{16}4,5,6,5,{8}1h[4:1],,2,3,{8}8b/1b,7,{16}2,3,4,5,6,7,8,1,2,";
const KEPT = brushPath(ringMark(nx(59.5), LANE_Y(4.5), 60, 100), 3.4);

const STEPS = [
  {
    name: "Listen",
    body: "The track is separated into four stems and read as spectrograms, alongside features from a frozen music model. Everything after this is decided from what can be heard here.",
  },
  {
    name: "MPR Aria",
    body: "Aria decides when notes happen. A section planner sets how dense each part of the song should be, then the onset model places notes on the beat grid. It also learns the notes charters add that the audio doesn’t strictly contain.",
  },
  {
    name: "MPR Cadence",
    body: "Cadence decides what each note is and where it goes: tap, hold, slide, touch or break, which button or sensor, and the shape of each slide. It tracks both hands as it writes, and rules taken from play-testers block patterns players find unplayable.",
  },
  {
    name: "MPR Sonata + HandSim 2.0",
    body: "In MPR 1.5 and 2.0, Sonata writes rhythm and placement together in one decoder. It drafts multiple candidates, scores hand flow and 550 ms sightreading with HandSim 2.0, and keeps a clean simai file ready for a player.",
  },
] as const;

export function HowItWorks() {
  const [stage, setStage] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const sheetRef = useRef<SVGSVGElement>(null);

  // The step under the middle of the visible reading area is the stage; how far that line has travelled
  // through the step moves the "now" line across the sheet and writes that stage's layer. On narrow
  // screens the sheet is pinned on top, so the reading area starts below it.
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stacked = window.matchMedia("(max-width: 900px)");
    const figure = sheet.closest("figure");
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = stacked.matches && figure ? figure.getBoundingClientRect().bottom : 0;
      const mid = (top + window.innerHeight) / 2;
      let current = 0;
      let local = 0;
      stepRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= mid) {
          current = i;
          local = Math.min(1, Math.max(0, (mid - r.top) / r.height));
        }
      });
      for (let i = 0; i < STEPS.length; i++) {
        const fill = reduced || i < current ? 1 : i === current ? local : 0;
        sheet.style.setProperty(`--l${i}`, fill.toFixed(4));
      }
      sheet.style.setProperty("--now", (reduced ? 1 : local).toFixed(4));
      setStage(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className={styles.layout}>
      <ol className={styles.steps}>
        {STEPS.map((step, i) => (
          <li
            key={step.name}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            data-active={stage === i || undefined}
            className={styles.step}
          >
            <h3 className={styles.stepTitle}>
              {step.name}
            </h3>
            <p className={styles.stepBody}>{step.body}</p>
          </li>
        ))}
      </ol>

      <figure className={styles.panelWrap}>
        <div className={`${styles.panel} graph-paper`}>
          <svg
            ref={sheetRef}
            className={styles.sheet}
            viewBox="-34 0 834 524"
            data-stage={stage}
            role="img"
            aria-label="A score sheet written left to right as you scroll: the song's waveform and four stems, then a density plan and onsets on the beat grid, then notes placed in button lanes 1 to 8 for two hands, then the kept candidate and its simai."
          >
            <defs>
              {STEPS.map((_, i) => (
                <clipPath key={i} id={`hiw-c${i}`}>
                  <rect x="-34" y="0" width="834" height="524" className={styles.wipe} style={{ ["--l" as string]: `var(--l${i})` }} />
                </clipPath>
              ))}
            </defs>

            {/* The staff: always faintly present, so the sheet never reads as empty. */}
            <g className={styles.staff}>
              <text x={X0} y="22">
                mix
              </text>
              <text x={X0} y="146">
                4 stems
              </text>
              <text x={X0} y="208">
                density plan
              </text>
              <text x={X0} y={ONSET_Y - 14}>
                onsets
              </text>
              <line x1={X0} y1={ONSET_Y} x2={X1} y2={ONSET_Y} />
              {Array.from({ length: 65 }, (_, i) => {
                const t = i % 16 === 0 ? 7 : i % 4 === 0 ? 4 : 1.5;
                return <line key={i} x1={X0 + i * COL} x2={X0 + i * COL} y1={ONSET_Y - t} y2={ONSET_Y + t} />;
              })}
              {[1, 2, 3, 4, 5, 6, 7, 8].map((b) => (
                <g key={b}>
                  <line x1={X0} y1={LANE_Y(b)} x2={X1} y2={LANE_Y(b)} />
                  <text x={X0 - 10} y={LANE_Y(b) + 4} textAnchor="end">
                    {b}
                  </text>
                </g>
              ))}
            </g>

            <g clipPath="url(#hiw-c0)" className={styles.layer}>
              {WAVE.map((e, i) => (
                <line
                  key={i}
                  x1={X0 + i * (COL / 2)}
                  x2={X0 + i * (COL / 2)}
                  y1={round(MIX_Y - e * 46)}
                  y2={round(MIX_Y + e * 46)}
                  className={styles.wave}
                  strokeWidth={i % 8 === 0 ? 1.8 : 1}
                />
              ))}
              {STEMS.map((stem, s) => (
                <path
                  key={s}
                  d={stem.map((e, i) => `${i ? "L" : "M"}${X0 + i * COL} ${round(158 + s * 11 - e * 4)}`).join("")}
                  className={styles.stem}
                />
              ))}
            </g>

            <g clipPath="url(#hiw-c1)" className={styles.layer}>
              <path
                d={DENSITY.map((d, s) => {
                  const y = round(232 - d * 18);
                  const x = X0 + s * 16 * COL;
                  return `${s === 0 ? `M${x} ${y}` : `V${y}`}H${x + 16 * COL}`;
                }).join("")}
                className={styles.density}
              />
              {[...new Set(NOTES.map(([c]) => c))].map((c) => (
                <circle key={c} cx={nx(c)} cy={ONSET_Y} r="3.6" className={styles.onset} />
              ))}
            </g>

            <g clipPath="url(#hiw-c2)" className={styles.layer}>
              <path d={`M${X0 - 26} ${LANE_Y(1) - 6}h-6V${LANE_Y(4) + 6}h6M${X0 - 26} ${LANE_Y(5) - 6}h-6V${LANE_Y(8) + 6}h6`} className={styles.bracket} />
              <text x={X0 - 38} y={(LANE_Y(2) + LANE_Y(3)) / 2 + 4} textAnchor="end" className={styles.hand}>
                R
              </text>
              <text x={X0 - 38} y={(LANE_Y(6) + LANE_Y(7)) / 2 + 4} textAnchor="end" className={styles.hand}>
                L
              </text>
              {NOTES.map(([c, b, kind]) => {
                const x = nx(c);
                const y = LANE_Y(b);
                const stroke = hueColor(b);
                return (
                  <g key={`${c}-${b}`} style={{ stroke }}>
                    {kind === "hold" && <line x1={x} y1={y} x2={x + 8 * COL} y2={y} className={styles.hold} />}
                    {kind === "slide" && (
                      <path d={`M${x} ${y}C${x + 40} ${y} ${x + 50} ${LANE_Y(3)} ${x + 90} ${LANE_Y(3)}`} className={styles.slide} />
                    )}
                    <circle cx={x} cy={y} r="5.5" className={styles.note} />
                    {kind === "break" && <circle cx={x} cy={y} r="9.5" className={styles.note} />}
                  </g>
                );
              })}
            </g>

            <g clipPath="url(#hiw-c3)" className={styles.layer}>
              <path d={KEPT} className={styles.kept} />
              <text x={nx(59.5) - 72} y={LANE_Y(8) + 26} textAnchor="end" className={styles.keptLabel}>
                kept: 1 of 6, checked by HandSim 2.0
              </text>
              <text x={X0} y={SIMAI_Y} className={styles.simai} textLength={X1 - X0} lengthAdjust="spacingAndGlyphs">
                {SIMAI}
              </text>
            </g>

            <g className={styles.now}>
              <line x1="0" y1="10" x2="0" y2="516" />
              <text x="6" y="20">
                now
              </text>
            </g>
          </svg>
        </div>
        <figcaption className="fig">
          Illustrative notes and simai, drawn by hand. Not model output.
        </figcaption>
      </figure>
    </div>
  );
}
