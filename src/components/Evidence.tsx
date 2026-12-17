import styles from "./Evidence.module.css";

type Result = "a" | "even";

const BLIND_TESTS: { a: string; b: string; result: Result; verdict: string; source: string }[] = [
  { a: "Aria 0.3", b: "Aria 0.4", result: "a", verdict: "0.3 kept. 0.4 lost the blind test.", source: "Model card" },
  { a: "Cadence 0.7", b: "Cadence 0.7c", result: "even", verdict: "Couldn’t tell them apart.", source: "Journal 35" },
  {
    a: "Cadence 0.9.1",
    b: "Cadence 0.8.1",
    result: "even",
    verdict: "Hard to tell, though 0.9.1 had 1.5× the slide chains on paper.",
    source: "Journal 42",
  },
  {
    a: "Cadence 1.0.1",
    b: "Cadence 0.9.1",
    result: "a",
    verdict: "The first blind test with a clear winner.",
    source: "Journal 43",
  },
  {
    a: "21M test model",
    b: "MPR 1.5",
    result: "a",
    verdict: "First on 4 of 5 songs in a three-way blind test by a high-rated player. MPR 1.5 came last on two.",
    source: "Journal 60",
  },
  {
    a: "MPR 2.2",
    b: "MPR 2.0",
    result: "a",
    verdict:
      "Won all 3 Lv 15.0 boss songs on stamina and hand flow; tied on 14.0; sparser fine detail on one 14.3 chorus inspired tunable controls.",
    source: "Journal 64",
  },
  {
    a: "MPR 2.5 (10k)",
    b: "ChoreoBase v2 (8k)",
    result: "a",
    verdict:
      "Clear win on Cross†Over MASTER 14.2: cleaner slide choreography and denser second-chorus 1/16 phrasing after Modern DX Cooldown + decoupled prior. Re:MASTER escalation kept for Stage-2 SFT.",
    source: "Journal 74",
  },
  {
    a: "Sonata 4.1 SFT",
    b: "Sonata 4.1 Base",
    result: "a",
    verdict:
      "0/16 infeasible and −53% strict slide defects on Eval v2.1; veteran playtest confirmed natural hand ordering and slide-to-alternating flow, while surfacing 2-tap lead-in phrasing now targeted by RLHF Arena.",
    source: "Eval v2.1",
  },
];

export function BlindTests() {
  return (
    <ol className={styles.tests} data-reveal="stagger">
      {BLIND_TESTS.map((t, i) => (
        <li key={`${t.a}-${t.b}`} className={styles.test} style={{ ["--i" as string]: i }}>
          <div className={styles.versus} data-result={t.result}>
            <span className={styles.side} data-side="a">
              {t.a}
            </span>
            <span className={styles.side} data-side="b">
              {t.b}
            </span>
          </div>
          <p className={styles.verdict}>{t.verdict}</p>
          <span className={styles.source}>{t.source}</span>
        </li>
      ))}
    </ol>
  );
}

/** Journals 60 & 64: dev set, 94 charts from 81 songs (@offline, zero reranking). */
const COMPARE: { label: string; v15: string; v20: string; v22: string; official: string; behind?: boolean }[] = [
  { label: "Style distance to official (MMD² × 100)", v15: "4.31", v20: "0.64", v22: "0.54", official: "0.74" },
  { label: "High-diff hand teleports (Lv ≥ 13.5)", v15: "—", v20: "0.047", v22: "0.0105", official: "0.0125" },
  { label: "High-diff bad fast jacks (/1k, Lv ≥ 13.5)", v15: "—", v20: "15.30", v22: "9.00", official: "7.17" },
  { label: "Constant MAE (Lv 14.5–15)", v15: "—", v20: "0.47", v22: "0.40", official: "0.00" },
  { label: "32nd-note share, closer to official", v15: "—", v20: "1.6%", v22: "3.1%", official: "4.2%" },
  { label: "Slide share, closer to official", v15: "—", v20: "12.3%", v22: "13.7%", official: "15.1%" },
  { label: "DX Touch share (0 touch jacks)", v15: "—", v20: "2.5%", v22: "3.3%", official: "6.5%" },
  { label: "Charts flagged unplayable (VM red)", v15: "18", v20: "1", v22: "1", official: "0" },
  { label: "Onset F1, higher is better", v15: "0.726", v20: "0.718", v22: "0.715", official: "—", behind: true },
];

export function Compare() {
  return (
    <figure className={styles.follow}>
      <table className={`${styles.table} ${styles.compare}`} data-reveal="up">
        <caption className="visually-hidden">
          MPR 1.5, MPR 2.0 and MPR 2.2 on 94 development charts, with official charts for reference.
        </caption>
        <thead>
          <tr>
            <th scope="col">Measure</th>
            <th scope="col" className={styles.num}>
              1.5
            </th>
            <th scope="col" className={styles.num}>
              2.0
            </th>
            <th scope="col" className={`${styles.num} ${styles.ours}`}>
              MPR 2.2
            </th>
            <th scope="col" className={styles.num}>
              Official
            </th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((r) => (
            <tr key={r.label} data-behind={r.behind || undefined}>
              <th scope="row">{r.label}</th>
              <td className={`${styles.num} ${styles.dim}`}>{r.v15}</td>
              <td className={`${styles.num} ${styles.dim}`}>{r.v20}</td>
              <td className={`${styles.num} ${styles.ours}`}>{r.v22}</td>
              <td className={`${styles.num} ${styles.dim}`}>{r.official}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className={styles.caption}>
        94 development charts from 81 songs, journals 60 &amp; 64 (zero reranking). Lower is better except 32nd/slide/touch
        shares (closer to official) and onset F1. Official style: split-half 95th percentile; elsewhere, official charts
        under the same HandSim 2.1 checker. Not the sealed 207-song test set.
      </figcaption>
    </figure>
  );
}

/** Journal 48 §9, Cadence 1.0.2, all 207 unseen test songs, median Spearman per song. */
const FOLLOW: { label: string; human: number; model: number; random: number }[] = [
  { label: "Density", human: 0.567, model: 0.582, random: 0.028 },
  { label: "Fast notes", human: 0.47, model: 0.356, random: 0.019 },
  { label: "Doubles", human: 0.268, model: 0.224, random: -0.001 },
  { label: "Holds", human: 0.196, model: 0.175, random: -0.022 },
  { label: "Touch", human: 0.232, model: 0.097, random: -0.044 },
  { label: "Slides", human: 0.272, model: 0.011, random: 0.022 },
  { label: "Breaks", human: 0.376, model: 0.077, random: 0.066 },
];
const SCALE_MAX = 0.7;
const pct = (v: number) => (Math.max(0, v) / SCALE_MAX) * 100;
const fmt = (v: number) => v.toFixed(3).replace(/^(-?)0\./, "$1.").replace("-", "−");

export function SectionFollow() {
  return (
    <figure className={styles.follow}>
      <div className={styles.legend} aria-hidden="true">
        <span>
          <i className={styles.keyModel} /> Maiperatorinator
        </span>
        <span>
          <i className={styles.keyHuman} /> A second official chart
        </span>
        <span>
          <i className={styles.keyRandom} /> Chance
        </span>
      </div>
      <table className={styles.table} data-reveal="up">
        <caption className="visually-hidden">
          Spearman correlation across 4-bar sections between each chart and the official chart, median over 207 test
          songs.
        </caption>
        <thead>
          <tr>
            <th scope="col">Technique</th>
            <th scope="col" className={styles.axisHead}>
              <span className="visually-hidden">Bar from 0 to 0.7</span>
            </th>
            <th scope="col" className={styles.num}>
              Model
            </th>
            <th scope="col" className={styles.num}>
              Human
            </th>
          </tr>
        </thead>
        <tbody>
          {FOLLOW.map((r, i) => {
            const lagging = r.human - r.model > 0.1;
            return (
              <tr key={r.label} data-lagging={lagging || undefined}>
                <th scope="row">{r.label}</th>
                <td className={styles.track} aria-hidden="true">
                  <span className={styles.rail} />
                  <span
                    className={styles.bar}
                    style={{ width: `${pct(r.model)}%`, ["--i" as string]: i }}
                  />
                  <span className={styles.human} style={{ left: `${pct(r.human)}%` }} />
                  <span className={styles.random} style={{ left: `${pct(r.random)}%` }} />
                </td>
                <td className={styles.num}>{fmt(r.model)}</td>
                <td className={`${styles.num} ${styles.dim}`}>{fmt(r.human)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <figcaption className={styles.caption}>
        Spearman correlation across 4-bar sections, median over all 207 test songs the model never saw. Cadence 1.0.2,
        journal 48.
      </figcaption>
    </figure>
  );
}
