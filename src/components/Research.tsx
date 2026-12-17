import site from "@/app/site.module.css";
import { Plate, type Motif } from "./Art";
import styles from "./Research.module.css";

type Tone = "moss" | "saffron" | "sky" | "coral" | "lilac";

/**
 * Each entry's plate: an engraved motif on a flat colour block. Split plates put graph paper under
 * the left half, with the motif crossing the seam. Wide entries span two columns.
 */
const ART: Record<string, { motif: Motif; tone: Tone; wide?: boolean; split?: boolean }> = {
  "13": { motif: "plan", tone: "moss" },
  "14": { motif: "split", tone: "saffron" },
  "17": { motif: "wave", tone: "sky", split: true },
  "19": { motif: "simai", tone: "lilac" },
  "24": { motif: "eclipse", tone: "coral", split: true },
  "30": { motif: "lanes", tone: "moss" },
  "36": { motif: "slide", tone: "sky", split: true },
  "40": { motif: "hands", tone: "saffron" },
  "46": { motif: "dots", tone: "lilac", split: true },
  "48": { motif: "bars", tone: "coral", wide: true },
  "52 §30": { motif: "arms", tone: "sky", split: true },
  "60": { motif: "curve", tone: "saffron", wide: true },
  "60 §3.6": { motif: "ring", tone: "moss" },
  "61": { motif: "arms", tone: "coral", wide: true },
  "64": { motif: "ring", tone: "saffron", wide: true },
  "74": { motif: "slide", tone: "sky", wide: true },
  "75": { motif: "choreo", tone: "coral", wide: true },
};

/** English summaries of journal entries. Every figure is taken from the entry it cites. */
const ENTRIES: { no: string; title: string; finding: string; detail: string }[] = [
  {
    no: "13",
    title: "Planning is the bottleneck",
    finding: "Generated density came out flattened. Given the official chart’s plan, onset F1 reached 0.859.",
    detail: "So the next step was a separate section planner. Plan 1.0 improved things slightly.",
  },
  {
    no: "14",
    title: "Starting over as Aria and Cadence",
    finding: "Level 14+ charts were only 4% of the training data, and the evaluation measured the wrong things.",
    detail:
      "The pipeline was split in two and renamed: MPR Aria decides when notes happen, MPR Cadence decides what and where.",
  },
  {
    no: "17",
    title: "Notes the audio doesn’t contain",
    finding:
      "For 96% of the fine notes the model missed, it gave them almost zero probability. Over half of the fine notes in 14+ charts have no audio evidence at all.",
    detail:
      "Charters invent rhythm the song only implies. Aria 0.2 was trained to add those notes rather than only transcribe what it hears.",
  },
  {
    no: "19",
    title: "Rhythm variety",
    finding:
      "The model’s rhythm entropy was 2.06 against 2.42 for official charts, with half as many gallops and syncopations.",
    detail:
      "Aria 0.4 weighted rare rhythms more heavily in training. In its blind test against Aria 0.3 it lost one song and drew the other, so 0.3 stayed.",
  },
  {
    no: "24",
    title: "33 spots players called unplayable",
    finding:
      "Each one was diagnosed by hand. Some also appear in official charts: players are stricter than the official charters.",
    detail: "Five new hard rules came out of it, applied while decoding. The model itself didn’t change.",
  },
  {
    no: "30",
    title: "Preference training",
    finding:
      "1,200 official chart windows, four candidates each, scored on player rules, official style and section-following: 2,411 preference pairs.",
    detail: "Cadence 0.6 was trained on these pairs with DPO, alongside the usual loss on official charts.",
  },
  {
    no: "36",
    title: "Slides aren’t rare, they’re isolated",
    finding:
      "Our section planner tracks the official chart with a correlation of 0.595, about the same as two human charters on the same song (0.600).",
    detail:
      "The real gap was slides: they came out isolated because our safety rules were stricter than official charts are.",
  },
  {
    no: "40",
    title: "Two hands, simulated (v1)",
    finding:
      "Our first two-hand simulator played each chart with minimum-jerk movement, speed, interference and rule-based first-sight reading.",
    detail:
      "It produced our first stress curves and replay page, but later audits showed its speed-based score rewarded sparse charts 91.9% of the time and suffered from a 22.5° ring-orientation offset. Replaced by HandSim 2.0 in journal 61.",
  },
  {
    no: "46",
    title: "What is a good chart?",
    finding:
      "A survey of the Chinese, Japanese and English/Korean communities, contest rubrics, official charters and 60 papers.",
    detail:
      "They agree on 12 points. The entry sets out six quality axes and compares how the communities define an unplayable pattern with our detectors.",
  },
  {
    no: "48",
    title: "Section by section",
    finding:
      "On all 207 test songs, density follows the song as closely as a second official chart of the same song does. Fast notes trail, and slides and breaks sit at chance.",
    detail:
      "Each test song is cut into 4-bar sections and compared to its own official chart, with a human ceiling and a chance floor. This replaced whole-song ratios, which hid everything.",
  },
  {
    no: "52 §30",
    title: "Do the arms collide?",
    finding:
      "On 207 test charts, MPR 1.5 has 15–35% more arm conflicts than official charts, and fewer than Cadence 1.0.2.",
    detail:
      "Arms are modelled as straight lines from fixed shoulders, so this is a first approximation. Arm conflicts are real but far from the model’s main problem.",
  },
  {
    no: "60",
    title: "MPR 2.0, stage 3",
    finding: "A 21M test model from the 2.0 programme ranked first on 4 of 5 songs in a three-way blind test by a high-rated player.",
    detail:
      "Its style distance to official charts (MMD² × 100) fell from 4.31 for MPR 1.5 to 0.61. Low onset recall and too little Touch remain, and stage 3 is designed around them.",
  },
  {
    no: "60 §3.6",
    title: "Sonata 2.0 v2.1 (base decoder)",
    finding:
      "On 94 development charts, style distance to official charts fell to 0.64 (MPR 1.5: 4.31). For the first time, all five style families sit within the spread between official charts.",
    detail:
      "One chart in 94 had a spot flagged unplayable (MPR 1.5: 18), and none was impossible for two hands. Subsequent human playtests showed whole-set averages still hid under-dense 14+ charts, narrow scatter ranges, and hand-flow gaps — leading to journal 61.",
  },
  {
    no: "61",
    title: "HandSim 2.0: rebuilding hand simulation",
    finding:
      "Player feedback exposed a 22.5° orientation bug and a 91.9% sparseness-cheat flaw in our old hand checkers. The rebuilt SI-scale biomechanical + 550 ms sightread engine hits 93–100% paired corruption detection and closes the cheat loophole (43.2%).",
    detail:
      "Decode-time reranking on all 94 development charts reached 0 unplayable charts, raised onset F1 to 0.725, recovered level-14 density (0.860 → 0.975), and cut awkwardness by 71% — but exposed selection bias against slides (12.3% → 9.3%, style distance 1.47), motivating slide-matched preference post-training next.",
  },
  {
    no: "64",
    title: "MPR 2.2: Aria Next v3 & Embodied Sonata Next v2",
    finding:
      "Mel-Band-RoFormer vocals + 4-phase sub-pixel Aria Next v3 (49.2M, oracle F1 0.774) and an embodied causal two-hand Sonata Next v2 (55.1M, val CE 0.4463) swept all five style families (MMD 0.54) and cut high-difficulty hand teleports by 78%.",
    detail:
      "Fixing a 25× survival-bias indexing bug (strict_future_surv) and adding zero-point density calibration (prior_logit_bias = +1.10) recovered full boss stamina (PANDORA 15.0 constant 14.49 vs official 14.44) and won 3/3 Lv 15.0 blind tests. Honest caveats: overall onset F1 is tied with MPR 2.0 (0.715 vs 0.718, p = 0.13) and slide prep rush rose alongside +12% more slides.",
  },
  {
    no: "74",
    title: "MPR 2.5: Clean-Slate ChoreoBase v2",
    finding:
      "Rebuilding the base model from scratch with 2-Bar Slide-First ordering, explicit L_/R_ & SWEEP hand tokens, and a 17-sensor 6-frame ArcadeState cut HandSim 3.0 infeasible spots by 74% (0.37 vs official 1.40) and awkwardness by 26% (0.312 vs 0.422) across all 94 dev charts.",
    detail:
      "Decoupled prior decoding (ps = 1.15, bs = 1.75) + Step 10,000 Modern DX Cooldown reached 0.713 onset F1 (single candidate, zero rerank), 2.3× DX Touch (1.3% → 3.0%), 27.5% unique slide shapes, 0.00 Touch Hold overlaps, and 0.00 tiny holds — while bucketed native CUDA Graphs sped up decoding 6.4× (0.000000 max diff). Stage-2 SFT (Re:MASTER escalation & peak chorus contrast) is paused while players evaluate this clean base.",
  },
  {
    no: "75",
    title: "MPR 4.1: Sonata 4.1 SFT & 33-Sensor Physics",
    finding:
      "Scaling to 124M parameters with 4-Bar Slide-First phrases, 33-sensor ArcadeStateV4, and curated Stage-2 SFT reached 0/16 infeasible charts, 0/16 multi-hand overloads, 0.290 median HandSim 3.0 awkwardness (vs GT 0.403), and −53% strict slide defects (5.05 vs Base 10.78) on Eval v2.1.",
    detail:
      "Four real-cabinet fixes discovered via playtesting — strict-prefix stacked slide guard (verified across 6,157 SEGA symmetric pairs), 120 ms slide-start sensor clearance, sub-65 ms micro-teleport/chord guards, and lookahead lane checks — cut worst-4-bar peak awkwardness by 63% vs GT (1.197 vs 3.214) and eliminated 9/9 mid-song SLIDE_PASS aborts. Veteran playtesters still spot subtle 2-tap lead-in and climax phrasing gaps, motivating the new 4-bar RLHF Arena for counterfactual Edit-DPO.",
  },
];

/** How many of the newest entries show before the rest fold away. */
const VISIBLE = 6;

function Cards({ entries, offset }: { entries: typeof ENTRIES; offset: number }) {
  return (
    <ol className={styles.grid} data-reveal="stagger">
      {entries.map((e, n) => {
        const i = offset + n;
        const art = ART[e.no];
        return (
          <li key={e.no} className={styles.card} data-wide={art.wide || undefined} style={{ ["--i" as string]: n % 3 }}>
            <div className={styles.art} data-split={art.split || undefined} style={{ background: `var(--${art.tone})` }}>
              {art.split && <div className={`${styles.paper} graph-paper`} />}
              <Plate motif={art.motif} id={`j${i}`} className={styles.plate} />
              {art.split && <Plate motif={art.motif} id={`j${i}p`} className={`${styles.plate} ${styles.platePaper}`} />}
              <span className={styles.no}>Journal {e.no}</span>
            </div>
            <details className={styles.details}>
              <summary className={styles.summary}>
                <span className={styles.title}>{e.title}</span>
                <span className={styles.finding}>{e.finding}</span>
                <span className={styles.foot}>
                  <span className={styles.more}>The rest of the entry</span>
                  <svg className={styles.toggle} viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8h10M8 3v10" />
                  </svg>
                </span>
              </summary>
              <p className={styles.detail}>{e.detail}</p>
            </details>
          </li>
        );
      })}
    </ol>
  );
}

/** Newest entries first; the earlier ones stay one click away instead of filling the page. */
export function Research() {
  const newest = [...ENTRIES].reverse();
  const earlier = newest.slice(VISIBLE);
  return (
    <>
      <Cards entries={newest.slice(0, VISIBLE)} offset={0} />
      <details className={styles.earlier}>
        <summary className={`${site.pill} ${site.pillDark} ${styles.earlierToggle}`}>
          <span className={styles.earlierShow}>Show {earlier.length} earlier entries</span>
          <span className={styles.earlierHide}>Hide earlier entries</span>
        </summary>
        <Cards entries={earlier} offset={VISIBLE} />
      </details>
    </>
  );
}
