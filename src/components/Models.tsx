import { Plate, type Motif } from "./Art";
import styles from "./Models.module.css";

const MODELS = [
  {
    name: "MPR 2.0",
    state: "In alignment",
    live: true,
    art: { motif: "ring" as Motif, tone: "var(--sky)" },
    summary:
      "Base models are trained (78.0M parameters across Aria 2.0 and Sonata 2.0 v2.1) and playtested. HandSim 2.0 is built; preference post-training, formal blind tests, and the sealed test set come next.",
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
    art: { motif: "prism" as Motif, tone: "var(--saffron)" },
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
        <article key={m.name} className={styles.card} style={{ ["--i" as string]: i }}>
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
