import { Plate, type Motif } from "./Art";
import styles from "./Models.module.css";

const MODELS = [
  {
    name: "MPR 3.0 Maestro",
    state: "Live default",
    live: true,
    featured: true,
    art: { motif: "maestro" as Motif, tone: "var(--coral)" },
    summary:
      "Now the flagship default on PrisX AI Platform (198.1M trained parameters, ~800M end-to-end). Pairs 200 Hz transient ears with an 88-dim HandCanvasV2 decoder, Dual-Mode Locked/Joint rhythm, and native Era, Version & Charter controls.",
    rows: [
      ["Trained models", "Aria 4.1 + 4.0 v2 (99.5M) + Embodied Sonata 3.0 (98.6M)"],
      ["Audio front-end", "200 Hz Transients + Mel-Band-RoFormer + CQT-HPSS + MuQ"],
      ["94 dev (Gold Precision)", "0/94 infeasible, 0/94 VM red, F1 0.726, inner muri −56%"],
      ["Platform controls", "Locked/Joint modes, 4 presets, 7 knobs, Era & 30 Charters"],
    ],
  },
  {
    name: "MPR 2.2",
    state: "Selectable",
    live: false,
    featured: false,
    art: { motif: "wave" as Motif, tone: "var(--saffron)" },
    summary:
      "Previous release (104.2M trained parameters across Aria Next v3 and Embodied Sonata Next v2), kept selectable on PrisX AI Platform with its six tuning knobs.",
    rows: [
      ["Trained models", "Aria Next v3 soup (49.2M) + Embodied Sonata Next v2 (55.1M)"],
      ["Style & hands (94 dev)", "MMD 0.54 (5/5 sweep); teleports −78%; bad jacks −41%"],
      ["Unplayable", "5 infeasible / 1 VM red of 94 dev charts"],
      ["Platform controls", "4 presets + 6 tuning knobs"],
    ],
  },
  {
    name: "MPR 2.0",
    state: "Legacy available",
    live: false,
    featured: false,
    art: { motif: "arms" as Motif, tone: "var(--sky)" },
    summary:
      "Earlier generation (78.0M trained parameters across Aria 2.0 and Sonata 2.0 v2.1), still selectable on PrisX AI Platform with optional HandSim 2.0 reranking.",
    rows: [
      ["Trained models", "Aria 2.0 (25.4M) + Sonata 2.0 v2.1 (52.5M)"],
      ["Hand engine", "HandSim 2.0: 3D forearm DP + 550 ms sightread"],
      ["Base style distance", "0.64 on 94 dev charts (MPR 1.5: 4.31)"],
      ["Unplayable", "1 of 94 base / 0 of 94 reranked (MPR 1.5: 18)"],
    ],
  },
  {
    name: "MPR 1.5",
    state: "Finished",
    live: false,
    featured: false,
    wide: true,
    art: { motif: "prism" as Motif, tone: "var(--moss)" },
    summary: "The version in our report. Sonata writes rhythm and placement together, guided by Aria’s onset priors.",
    rows: [
      ["Decoder", "MPR Sonata, rhythm and notes in one pass"],
      ["Onset prior", "MPR Aria, four-stem audio"],
      ["Selection", "Eight candidates, the most playable kept"],
      ["Evaluated on", "207 test songs never seen in training"],
    ],
  },
];

export function Models() {
  return (
    <div className={styles.grid} data-reveal="stagger">
      {MODELS.map((m, i) => (
        <article
          key={m.name}
          className={styles.card}
          data-featured={m.featured || undefined}
          data-wide={("wide" in m && m.wide) || undefined}
          style={{ ["--i" as string]: i }}
        >
          <div className={styles.art} style={{ background: m.art.tone }}>
            <Plate motif={m.art.motif} id={`m${i}`} className={styles.plate} />
          </div>
          <header className={styles.head}>
            <h3 className={styles.name}>{m.name}</h3>
            <span className={styles.state} data-live={m.live || undefined}>
              {m.state}
            </span>
          </header>
          <p className={styles.summary}>{m.summary}</p>
          <dl className={styles.rows}>
            {m.rows.map(([k, v]) => (
              <div key={k} className={styles.row}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a href="#research" className={styles.link}>
            Read the research
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </article>
      ))}
    </div>
  );
}
