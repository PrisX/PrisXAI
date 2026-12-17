import { Plate, type Motif } from "./Art";
import styles from "./Models.module.css";

const MODELS = [
  {
    name: "Sonata 4.1 SFT",
    state: "Live default",
    live: true,
    featured: true,
    art: { motif: "choreo" as Motif, tone: "var(--coral)" },
    summary:
      "Now the default on PrisX AI Platform (`sonata-4.1-sft`). Pairs Aria 4.1 with Sonata 4.1 SFT (124M, 4-bar Slide-First, explicit L/R & SWEEP tokens, 33-sensor ArcadeStateV4) — fine-tuned on curated modern DX charts and aligned via the new RLHF Arena.",
    rows: [
      ["Trained models", "Aria 4.1 + Sonata 4.1 SFT (123.95M, Stage-2 EMA)"],
      ["Choreography", "4-Bar Slide-First + 33-sensor ArcadeStateV4 + HandSim 3.0"],
      ["Eval v2.1 (16 DX)", "0/16 infeasible · 0/16 overload · awk 0.290 · strict −53%"],
      ["Alignment & preview", "Live RLHF Arena ($1/$5/$10 no cap) + Web mai Chart X"],
    ],
  },
  {
    name: "Sonata 4.1 Base",
    state: "Live selectable",
    live: true,
    featured: false,
    art: { motif: "slide" as Motif, tone: "var(--sky)" },
    summary:
      "Pretrained 124M base model (`sonata-4.1`) selectable alongside SFT on PrisX AI Platform for broader stylistic variance across eras and blind A/B comparison.",
    rows: [
      ["Trained models", "Aria 4.1 + Sonata 4.1 Base (123.95M, Step 3k EMA)"],
      ["Physics guards", "Same 33-sensor ArcadeStateV4 & Strict Slide Auditor"],
      ["Eval v2.1 (16 DX)", "0/16 infeasible · awk 0.299 · Onset F1 0.704 · curv 31.8%"],
      ["Use case", "Pre-SFT diversity, style exploration & blind A/B baselines"],
    ],
  },
  {
    name: "MPR 2.5 / 2.2 / 2.0",
    state: "Retired · on record",
    live: false,
    featured: false,
    art: { motif: "ring" as Motif, tone: "var(--saffron)" },
    summary:
      "Earlier ChoreoBase v2 (60.1M), Embodied Sonata Next v2 (55.1M), and Sonata 2.0 generations have been retired from new chart creation on Platform. Historical charts and full benchmark posts stay on record.",
    rows: [
      ["MPR 2.5 (60.1M)", "2-Bar Slide-First · 17-sensor physics · 6.4× CUDAGraph"],
      ["MPR 2.2 (104.2M)", "Aria Next v3 + Embodied Sonata Next v2 · MMD 0.54"],
      ["MPR 2.0 (78.0M)", "Aria 2.0 + Sonata 2.0 v2.1 + HandSim 2.0 rerank"],
      ["Status", "Retired for new jobs · full logs archived in News"],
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
