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

/** Journal 60 §3.6: dev set, 94 charts from 81 songs. MPR 1.5 is `pd-start`, MPR 2.0 is Sonata 2.0 v2.1. */
const COMPARE: { label: string; a: string; b: string; official: string; behind?: boolean }[] = [
  { label: "Style distance to official charts", a: "4.31", b: "0.64", official: "0.74" },
  { label: "Style families inside the official spread", a: "0 of 5", b: "5 of 5", official: "—" },
  { label: "Charts flagged unplayable", a: "18", b: "1", official: "0" },
  { label: "Charts two hands can’t play", a: "1", b: "0", official: "3" },
  { label: "Slide conflicts per 1,000 notes", a: "24.7", b: "14.9", official: "19.2" },
  { label: "DX charts with no Touch notes", a: "11 of 57", b: "6 of 57", official: "3 of 57" },
  { label: "Onset F1, higher is better", a: "0.726", b: "0.718", official: "—", behind: true },
];

export function Compare() {
  return (
    <figure className={styles.follow}>
      <table className={`${styles.table} ${styles.compare}`} data-reveal="up">
        <caption className="visually-hidden">
          MPR 1.5 against MPR 2.0 on 94 development charts, with official charts for reference.
        </caption>
        <thead>
          <tr>
            <th scope="col">Measure</th>
            <th scope="col" className={styles.num}>
              MPR 1.5
            </th>
            <th scope="col" className={`${styles.num} ${styles.ours}`}>
              MPR 2.0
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
              <td className={`${styles.num} ${styles.dim}`}>{r.a}</td>
              <td className={`${styles.num} ${styles.ours}`}>{r.b}</td>
              <td className={`${styles.num} ${styles.dim}`}>{r.official}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className={styles.caption}>
        94 development charts from 81 songs, journal 60 §3.6 (base Sonata 2.0 v2.1 before HandSim 2.0 post-training).
        Lower is better except onset F1. Official style: how far one half of the official charts sits from the other
        (95th percentile); elsewhere, the official charts under the same checker. Not the sealed 207-song test set.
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
