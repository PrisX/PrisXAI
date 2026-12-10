import { Plate, type Motif } from "./Art";
import styles from "./Models.module.css";

const MODELS = [
  {
    name: "MPR 2.5",
    state: "Live default",
    live: true,
    featured: true,
    art: { motif: "choreo" as Motif, tone: "var(--coral)" },
    summary:
      "Now the default on PrisX AI Platform. Pairs Aria 4.1 (200 Hz Transients + Mel-Band-RoFormer) with clean-slate ChoreoBase v2 Flagship (60.1M) — 2-Bar Slide-First ordering, explicit two-hand tokens, and 17-sensor 6-frame real-cabinet physics.",
    rows: [
      ["Trained models", "Aria 4.1 + ChoreoBase v2 Flagship (60.1M, Step 10k EMA)"],
      ["Choreography", "2-Bar Slide-First + explicit L_/R_ & SWEEP_L/R tokens"],
      ["Arcade safety (94 dev)", "HS3 infeasible 0.37 (−74% vs Off.); 0 THold overlaps; F1 0.713"],
      ["Platform & speed", "6.4× faster CUDAGraph decode + embedded browser preview player"],
    ],
  },
  {
    name: "MPR 2.2",
    state: "Previous available",
    live: false,
    featured: false,
    art: { motif: "ring" as Motif, tone: "var(--saffron)" },
    summary:
      "Previous default (104.2M trained parameters across Aria Next v3 soup and Embodied Sonata Next v2), still selectable on PrisX AI Platform with its six chart tuning controls.",
    rows: [
      ["Trained models", "Aria Next v3 soup (49.2M) + Embodied Sonata Next v2 (55.1M)"],
      ["Audio front-end", "Mel-Band-RoFormer (228M) + CQT-HPSS + HTDemucs + MuQ-l8"],
      ["Style & hands (94 dev)", "MMD 0.54 (5/5 sweep); teleports −78%; bad jacks −41%"],
      ["Platform controls", "4 presets + 6 tuning knobs (fine detail, density, touch, jacks)"],
    ],
  },
  {
    name: "MPR 2.0",
    state: "Legacy available",
    live: false,
    featured: false,
    art: { motif: "arms" as Motif, tone: "var(--sky)" },
    summary:
      "Earlier release (78.0M trained parameters across Aria 2.0 and Sonata 2.0 v2.1), still selectable on PrisX AI Platform for side-by-side comparison.",
    rows: [
      ["Trained models", "Aria 2.0 (25.4M) + Sonata 2.0 v2.1 (52.5M)"],
      ["Hand engine", "HandSim 2.0: 3D forearm DP + 550 ms sightread"],
      ["Base style distance", "0.64 on 94 dev charts (MPR 1.5: 4.31)"],
      ["Unplayable", "1 of 94 base / 0 of 94 reranked (MPR 1.5: 18)"],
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
