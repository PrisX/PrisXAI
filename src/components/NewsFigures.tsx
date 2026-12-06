import styles from "./NewsFigures.module.css";

/**
 * Handcrafted SVG data figures for technical release articles.
 * Strictly adheres to DESIGN.md: warm ink & paper surfaces, hairline rules, matte collage hues
 * (no glow, no pure #000/#fff), tabular numerals, and honest caveats beside every win.
 */

function AriaSubdivisionsFigure() {
  const rows = [
    { label: "All onsets (oracle F1)", v20: 0.7439, v22: 0.7743, delta: "+3.04%" },
    { label: "Offbeat ticks", v20: 0.6188, v22: 0.6395, delta: "+2.07%" },
    { label: "1/16 subdivisions", v20: 0.5462, v22: 0.5529, delta: "+0.67%" },
    { label: "1/12 triplets", v20: 0.4693, v22: 0.5319, delta: "+6.26%" },
    { label: "1/32 bursts (1.05×)", v20: 0.3097, v22: 0.3224, delta: "+1.27%" },
    { label: "Low-vocal tracks (exp.)", v20: 0.7327, v22: 0.7493, delta: "+1.66%" },
  ];

  const left = 196;
  const width = 330;
  const maxVal = 0.85;
  const x = (v: number) => left + (v / maxVal) * width;
  const rowH = 44;
  const top = 34;
  const h = top + rows.length * rowH + 22;

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>Aria Next v3 vs Aria 2.0 onset detection</h3>
        <div className={styles.legend} aria-hidden="true">
          <span>
            <i className={styles.swatchNew} /> Aria Next v3 (soup, 49.2M, refine=0)
          </span>
          <span>
            <i className={styles.swatchOld} /> Aria 2.0 (25.4M, refine=1)
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 640 ${h}`}
        className={styles.svg}
        role="img"
        aria-label="Horizontal bar comparison of Aria Next v3 against Aria 2.0 onset F1 across rhythm subdivisions and low-vocal tracks on 94 development charts."
      >
        {[0, 0.2, 0.4, 0.6, 0.8].map((tick) => (
          <g key={tick}>
            <line x1={x(tick)} y1={top - 10} x2={x(tick)} y2={h - 24} className={styles.gridLine} />
            <text x={x(tick)} y={top - 16} textAnchor="middle" className={styles.axisLabel}>
              {tick.toFixed(1)}
            </text>
          </g>
        ))}

        {rows.map((r, i) => {
          const y = top + i * rowH;
          return (
            <g key={r.label}>
              {i > 0 && <line x1="0" y1={y - 6} x2="640" y2={y - 6} className={styles.rowRule} />}
              <text x="0" y={y + 15} className={styles.rowLabel}>
                {r.label}
              </text>
              {/* Aria 2.0 bar */}
              <rect x={left} y={y + 17} width={Math.max(2, x(r.v20) - left)} height="7" rx="1.5" className={styles.barOld} />
              {/* Aria Next v3 bar */}
              <rect x={left} y={y + 4} width={Math.max(2, x(r.v22) - left)} height="10" rx="1.5" className={styles.barNew} />
              <text x={x(r.v22) + 8} y={y + 13} className={styles.valPrimary}>
                {r.v22.toFixed(3)}
              </text>
              <text x={x(r.v20) + 8} y={y + 24} className={styles.valMuted}>
                {r.v20.toFixed(3)}
              </text>
              <text x="636" y={y + 15} textAnchor="end" className={styles.deltaGood}>
                {r.delta}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 1.</strong> Solo onset evaluation on 94 development charts (81 songs, zero forced plan). Adding
        Mel-Band-RoFormer clean vocal separation and 4-phase sub-pixel 1D upsampling raises overall oracle F1 by +3.04%,
        lifts 1/12 triplet F1 by +6.26%, and nearly halves the low-vocal gap (−4.27% to −2.28%).
      </figcaption>
    </figure>
  );
}

function StyleMmdFigure() {
  const rows = [
    { label: "Overall (5 families)", v20: 0.64, v22: 0.54, bold: true },
    { label: "Density", v20: 1.14, v22: 1.08 },
    { label: "Hands", v20: 0.54, v22: 0.16 },
    { label: "Note types", v20: 0.96, v22: 0.44 },
    { label: "Slides", v20: 0.65, v22: 0.53 },
    { label: "Patterns", v20: 0.64, v22: -0.4 },
  ];

  // Scale spans [-0.5, 1.25] so unbiased negative MMD² estimates plot honestly around 0.
  const left = 168;
  const width = 372;
  const minVal = -0.5;
  const maxVal = 1.25;
  const x = (v: number) => left + ((v - minVal) / (maxVal - minVal)) * width;
  const rowH = 38;
  const top = 36;
  const h = top + rows.length * rowH + 22;

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>Style distance to official charts (MMD² × 100, lower is better)</h3>
        <div className={styles.legend} aria-hidden="true">
          <span>
            <i className={styles.dotNew} /> MPR 2.2
          </span>
          <span>
            <i className={styles.dotOld} /> MPR 2.0
          </span>
          <span>
            <i className={styles.dashRef} /> Official split-half 95th pct (0.74)
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 640 ${h}`}
        className={styles.svg}
        role="img"
        aria-label="Cleveland dot plot comparing MPR 2.2 against MPR 2.0 style distance across five style families on 94 development charts. MPR 2.2 improves all five families."
      >
        {[-0.4, 0, 0.4, 0.8, 1.2].map((tick) => (
          <g key={tick}>
            <line
              x1={x(tick)}
              y1={top - 10}
              x2={x(tick)}
              y2={h - 24}
              className={tick === 0 ? styles.zeroLine : styles.gridLine}
            />
            <text x={x(tick)} y={top - 16} textAnchor="middle" className={styles.axisLabel}>
              {tick === 0 ? "0" : tick.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Official split-half noise P95 line */}
        <line x1={x(0.74)} y1={top - 10} x2={x(0.74)} y2={h - 24} className={styles.refLine} />
        <text x={x(0.74) + 5} y={top - 16} className={styles.refLabel}>
          0.74
        </text>

        {rows.map((r, i) => {
          const y = top + i * rowH + 14;
          const x20 = x(r.v20);
          const x22 = x(r.v22);
          return (
            <g key={r.label}>
              {i > 0 && <line x1="0" y1={y - 19} x2="640" y2={y - 19} className={styles.rowRule} />}
              <text x="0" y={y + 4} className={r.bold ? styles.rowLabelBold : styles.rowLabel}>
                {r.label}
              </text>
              <line x1={Math.min(x20, x22)} y1={y} x2={Math.max(x20, x22)} y2={y} className={styles.connector} />
              <circle cx={x20} cy={y} r="4.5" className={styles.pointOld} />
              <circle cx={x22} cy={y} r="5.5" className={styles.pointNew} />
              <text x="636" y={y + 4} textAnchor="end" className={styles.valPrimary}>
                {r.v22.toFixed(2)}{" "}
                <tspan className={styles.valMuted}>vs {r.v20.toFixed(2)}</tspan>
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 2.</strong> Unbiased MMD² × 100 on 94 development charts (negative values indicate zero measurable
        divergence within finite-sample noise). MPR 2.2 sweeps all five style families — cutting hands distance by 70%,
        note types by 54%, and patterns from 0.64 into the noise floor (−0.40).
      </figcaption>
    </figure>
  );
}

function BiomechFigure() {
  const rows = [
    {
      label: "Hand teleports (rate)",
      v22: 0.0105,
      v20: 0.047,
      off: 0.0125,
      max: 0.052,
      fmt: (n: number) => n.toFixed(4),
      note: "−78% · beats Official",
      regressed: false,
    },
    {
      label: "Bad fast jacks (/1k)",
      v22: 9.0,
      v20: 15.3,
      off: 7.17,
      max: 17.0,
      fmt: (n: number) => n.toFixed(2),
      note: "−41%",
      regressed: false,
    },
    {
      label: "Awkward fast transitions",
      v22: 0.622,
      v20: 0.674,
      off: 0.701,
      max: 0.78,
      fmt: (n: number) => n.toFixed(3),
      note: "−8% · beats Official",
      regressed: false,
    },
    {
      label: "Slide-exit snapback",
      v22: 0.388,
      v20: 0.414,
      off: 0.373,
      max: 0.48,
      fmt: (n: number) => n.toFixed(3),
      note: "−6%",
      regressed: false,
    },
    {
      label: "Slide prep rush",
      v22: 0.0419,
      v20: 0.0331,
      off: 0.0256,
      max: 0.05,
      fmt: (n: number) => n.toFixed(4),
      note: "+27% · caveat",
      regressed: true,
    },
  ];

  const left = 188;
  const width = 278;
  const rowH = 46;
  const top = 16;
  const h = top + rows.length * rowH + 14;

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>High-difficulty biomechanics (Lv ≥ 13.5, n = 37, lower is better)</h3>
        <div className={styles.legend} aria-hidden="true">
          <span>
            <i className={styles.swatchNew} /> MPR 2.2
          </span>
          <span>
            <i className={styles.swatchOld} /> MPR 2.0
          </span>
          <span>
            <i className={styles.tickRef} /> Official chart mean
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 640 ${h}`}
        className={styles.svg}
        role="img"
        aria-label="Normalized horizontal bars comparing high-difficulty HandSim 2.1 biomechanical metrics for MPR 2.2, MPR 2.0 and official charts across 37 charts of level 13.5 and above."
      >
        {rows.map((r, i) => {
          const y = top + i * rowH;
          const x = (v: number) => left + (v / r.max) * width;
          const xOff = x(r.off);
          return (
            <g key={r.label}>
              {i > 0 && <line x1="0" y1={y - 6} x2="640" y2={y - 6} className={styles.rowRule} />}
              <text x="0" y={y + 18} className={styles.rowLabel}>
                {r.label}
              </text>
              <rect x={left} y={y + 18} width={Math.max(2, x(r.v20) - left)} height="7" rx="1.5" className={styles.barOld} />
              <rect
                x={left}
                y={y + 5}
                width={Math.max(2, x(r.v22) - left)}
                height="10"
                rx="1.5"
                className={r.regressed ? styles.barWarn : styles.barNew}
              />
              {/* Official reference notch */}
              <line x1={xOff} y1={y + 2} x2={xOff} y2={y + 28} className={styles.offNotch} />
              <text x="480" y={y + 14} className={styles.valPrimary}>
                {r.fmt(r.v22)}{" "}
                <tspan className={styles.valMuted}>/ {r.fmt(r.v20)}</tspan>
              </text>
              <text x="636" y={y + 28} textAnchor="end" className={r.regressed ? styles.deltaWarn : styles.deltaGood}>
                {r.note}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 3.</strong> HandSim 2.1 X-ray on all 37 high-difficulty development charts (Lv ≥ 13.5) with zero
        reranking. Embodied Sonata Next v2 cuts hand teleports by 78% (beating official charts), bad jacks by 41%, and
        IOC awkwardness from +0.130 to −0.013. Trade-off: slide prep rush rises alongside the +12% jump in slide share.
      </figcaption>
    </figure>
  );
}

function DensityConstantFigure() {
  const cards = [
    {
      k: "High-diff density (Lv ≥ 13.5)",
      v22: "6.18 NPS",
      v20: "5.89",
      off: "6.37 Official",
      pct22: 97,
      pct20: 92,
    },
    {
      k: "32nd-note share",
      v22: "3.1%",
      v20: "1.6%",
      off: "4.2% Official",
      pct22: 74,
      pct20: 38,
    },
    {
      k: "Slide share",
      v22: "13.7%",
      v20: "12.3%",
      off: "15.1% Official",
      pct22: 91,
      pct20: 81,
    },
    {
      k: "DX Touch share (0 jacks)",
      v22: "3.3%",
      v20: "2.5%",
      off: "6.5% Official",
      pct22: 50,
      pct20: 38,
    },
    {
      k: "Constant MAE · All 94 charts",
      v22: "0.57",
      v20: "0.64",
      off: "Lower is better",
      pct22: 76,
      pct20: 85,
      lowerBetter: true,
    },
    {
      k: "Constant MAE · Lv 14.5–15",
      v22: "0.40",
      v20: "0.47",
      off: "PANDORA: 14.49 vs 14.44 Off.",
      pct22: 53,
      pct20: 63,
      lowerBetter: true,
    },
  ];

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>Density, note expressiveness &amp; constant accuracy (94 dev charts)</h3>
      </div>

      <div className={styles.metricGrid}>
        {cards.map((m) => (
          <div key={m.k} className={styles.metricCard}>
            <span className={styles.metricLabel}>{m.k}</span>
            <div className={styles.metricNums}>
              <strong className={styles.metricNow}>{m.v22}</strong>
              <span className={styles.metricWas}>vs {m.v20}</span>
            </div>
            <div className={styles.miniBars} aria-hidden="true">
              <span className={styles.miniTrack}>
                <i className={styles.miniFillNew} style={{ width: `${m.pct22}%` }} />
              </span>
              <span className={styles.miniTrack}>
                <i className={styles.miniFillOld} style={{ width: `${m.pct20}%` }} />
              </span>
            </div>
            <span className={styles.metricRef}>{m.off}</span>
          </div>
        ))}
      </div>

      <figcaption className={styles.caption}>
        <strong>Fig. 4.</strong> After zero-point calibration (prior_logit_bias = +1.10, rhythm temperature 0.82),
        MPR 2.2 closes the high-difficulty density gap to 97% of official, nearly doubles 32nd-note richness, increases
        DX Touch by 33% with zero touch jacks, and beats MPR 2.0 in constant MAE across every level bin.
      </figcaption>
    </figure>
  );
}

function Mpr30AriaEnsembleFigure() {
  const rows = [
    { label: "Aria Next v3 Soup (MPR 2.2)", exp: 0.7599, thr: 0.7541, note: "baseline" },
    { label: "Aria 4.0 v2 (1,758 high-res)", exp: 0.7602, thr: 0.7575, note: "+0.34% thr" },
    { label: "Aria 4.1 solo (5,758 + 200Hz)", exp: 0.7625, thr: 0.7611, note: "+0.70% thr" },
    { label: "Aria 4.1 + 4.0 v2 (50/50)", exp: 0.7644, thr: 0.7604, note: "MPR 3.0 default", highlight: true },
    { label: "Aria 4.1 + Era/Charter/Δlv*", exp: 0.7787, thr: 0.7768, note: "+1.62% steered" },
  ];

  const left = 210;
  const width = 310;
  const minVal = 0.74;
  const maxVal = 0.79;
  const x = (v: number) => left + ((v - minVal) / (maxVal - minVal)) * width;
  const rowH = 44;
  const top = 34;
  const h = top + rows.length * rowH + 22;

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>Aria 4.1 + 4.0 v2 onset detection (94 dev charts, zoom 0.74–0.79)</h3>
        <div className={styles.legend} aria-hidden="true">
          <span>
            <i className={styles.swatchNew} /> Expected F1
          </span>
          <span>
            <i className={styles.swatchOld} /> Threshold F1 (p ≥ 0.5)
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 640 ${h}`}
        className={styles.svg}
        role="img"
        aria-label="Horizontal bar chart comparing Aria Next v3 Soup, Aria 4.0 v2, Aria 4.1 solo, the Aria 4.1 + 4.0 v2 50/50 ensemble, and steered Aria 4.1 onset F1 on 94 development charts."
      >
        {[0.74, 0.75, 0.76, 0.77, 0.78, 0.79].map((tick) => (
          <g key={tick}>
            <line x1={x(tick)} y1={top - 10} x2={x(tick)} y2={h - 24} className={styles.gridLine} />
            <text x={x(tick)} y={top - 16} textAnchor="middle" className={styles.axisLabel}>
              {tick.toFixed(2)}
            </text>
          </g>
        ))}

        {rows.map((r, i) => {
          const y = top + i * rowH;
          return (
            <g key={r.label}>
              {i > 0 && <line x1="0" y1={y - 6} x2="640" y2={y - 6} className={styles.rowRule} />}
              <text x="0" y={y + 15} className={r.highlight ? styles.rowLabelBold : styles.rowLabel}>
                {r.label}
              </text>
              <rect x={left} y={y + 17} width={Math.max(2, x(r.thr) - left)} height="7" rx="1.5" className={styles.barOld} />
              <rect x={left} y={y + 4} width={Math.max(2, x(r.exp) - left)} height="10" rx="1.5" className={styles.barNew} />
              <text x={x(r.exp) + 8} y={y + 13} className={styles.valPrimary}>
                {r.exp.toFixed(4)}
              </text>
              <text x={x(r.thr) + 8} y={y + 24} className={styles.valMuted}>
                {r.thr.toFixed(4)}
              </text>
              <text x="636" y={y + 15} textAnchor="end" className={styles.deltaGood}>
                {r.note}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 1.</strong> Onset detection on 94 development charts (journal 70). Adding 200 Hz short-window
        transients and 3.3× more high-res audio (5,758 songs) pushes Aria 4.1 solo to 0.7625 / 0.7611 and the 50/50
        ensemble with Aria 4.0 v2 to 0.7644 pure audio. *Final row shows controllability when Era, Charter, and per-bar
        Δlevel are provided.
      </figcaption>
    </figure>
  );
}

function Mpr30DualModeCoreFigure() {
  const cards = [
    {
      k: "End-to-end Onset F1 (n = 94)",
      v30: "0.726",
      v22: "0.717",
      off: "Joint: 0.725 · p = 0.0055",
      pct30: 92,
      pct22: 82,
    },
    {
      k: "Infeasible charts (of 94)",
      v30: "0 / 94",
      v22: "5 / 94",
      off: "Joint: 0 / 94 · Official: 3 / 94",
      pct30: 4,
      pct22: 70,
    },
    {
      k: "VM red-flag charts (of 94)",
      v30: "0 / 94",
      v22: "1 / 94",
      off: "Joint: 1 / 94 · Official: 0 / 94",
      pct30: 4,
      pct22: 45,
    },
    {
      k: "Hard interference (/1k)",
      v30: "7.16",
      v22: "14.67",
      off: "Joint: 5.71 (−61%) · Off: 18.89",
      pct30: 38,
      pct22: 78,
    },
    {
      k: "Double-slide share",
      v30: "20.6%",
      v22: "17.4%",
      off: "Official: 26.7% · higher = richer",
      pct30: 77,
      pct22: 65,
    },
    {
      k: "Top-5 pattern share (diversity)",
      v30: "0.412",
      v22: "0.468",
      off: "Official: 0.401 · lower = richer",
      pct30: 66,
      pct22: 88,
    },
  ];

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>MPR 3.0 Gold Precision vs MPR 2.2 (94 dev charts, journal 71 §5.2)</h3>
      </div>

      <div className={styles.metricGrid}>
        {cards.map((m) => (
          <div key={m.k} className={styles.metricCard}>
            <span className={styles.metricLabel}>{m.k}</span>
            <div className={styles.metricNums}>
              <strong className={styles.metricNow}>{m.v30}</strong>
              <span className={styles.metricWas}>vs {m.v22}</span>
            </div>
            <div className={styles.miniBars} aria-hidden="true">
              <span className={styles.miniTrack}>
                <i className={styles.miniFillNew} style={{ width: `${m.pct30}%` }} />
              </span>
              <span className={styles.miniTrack}>
                <i className={styles.miniFillOld} style={{ width: `${m.pct22}%` }} />
              </span>
            </div>
            <span className={styles.metricRef}>{m.off}</span>
          </div>
        ))}
      </div>

      <figcaption className={styles.caption}>
        <strong>Fig. 2.</strong> Same 98.6M Sonata 3.0 Flagship checkpoint evaluated on 94 development charts with the
        slide-preserving Gold decoder (candidates = 4, tap/hold-only inner_muri_penalty = 0.55). Locked Precision reaches
        0/94 infeasible and 0/94 VM red while beating MPR 2.2 on onset F1, double-slides, and pattern diversity.
      </figcaption>
    </figure>
  );
}

function Mpr30HighDiffFeelFigure() {
  const rows = [
    {
      label: "Inner-ring muri (/1k)",
      v30: 9.91,
      v22: 22.3,
      off: 28.89,
      max: 32.0,
      fmt: (n: number) => n.toFixed(2),
      note: "−56% (Joint 8.12)",
      regressed: false,
    },
    {
      label: "Final-3 skip conflicts (/1k)",
      v30: 3.86,
      v22: 9.33,
      off: 8.82,
      max: 11.0,
      fmt: (n: number) => n.toFixed(2),
      note: "−59% (Joint 2.31)",
      regressed: false,
    },
    {
      label: "Unmotivated slow straights",
      v30: 0.329,
      v22: 0.786,
      off: 0.374,
      max: 0.9,
      fmt: (n: number) => n.toFixed(3),
      note: "−58% · beats Official",
      regressed: false,
    },
    {
      label: "Boxy 1/12 touch (/1k)",
      v30: 0.289,
      v22: 1.076,
      off: 0.802,
      max: 1.2,
      fmt: (n: number) => n.toFixed(3),
      note: "−73% · beats Official",
      regressed: false,
    },
    {
      label: "Touch overlap (/1k)",
      v30: 0.387,
      v22: 0.92,
      off: 4.27,
      max: 1.2,
      fmt: (n: number) => n.toFixed(3),
      note: "−58% (Joint 0.024)",
      regressed: false,
    },
    {
      label: "Slide share (all 94, caveat)",
      v30: 0.118,
      v22: 0.141,
      off: 0.151,
      max: 0.17,
      fmt: (n: number) => `${(n * 100).toFixed(1)}%`,
      note: "−2.3 pts · tunable",
      regressed: true,
    },
  ];

  const left = 190;
  const width = 266;
  const rowH = 46;
  const top = 16;
  const h = top + rows.length * rowH + 14;

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>High-difficulty playability &amp; aesthetics (Lv ≥ 13.5, n = 37)</h3>
        <div className={styles.legend} aria-hidden="true">
          <span>
            <i className={styles.swatchNew} /> MPR 3.0 Gold Precision
          </span>
          <span>
            <i className={styles.swatchOld} /> MPR 2.2
          </span>
          <span>
            <i className={styles.tickRef} /> Official mean
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 640 ${h}`}
        className={styles.svg}
        role="img"
        aria-label="Normalized horizontal bars comparing high-difficulty inner-ring muri, final-3 skip conflicts, unmotivated slow straights, boxy 1/12 touch, touch overlap, and overall slide share for MPR 3.0 Gold Precision, MPR 2.2, and official charts."
      >
        {rows.map((r, i) => {
          const y = top + i * rowH;
          const x = (v: number) => left + (Math.min(v, r.max) / r.max) * width;
          const xOff = x(r.off);
          return (
            <g key={r.label}>
              {i > 0 && <line x1="0" y1={y - 6} x2="640" y2={y - 6} className={styles.rowRule} />}
              <text x="0" y={y + 18} className={styles.rowLabel}>
                {r.label}
              </text>
              <rect x={left} y={y + 18} width={Math.max(2, x(r.v22) - left)} height="7" rx="1.5" className={styles.barOld} />
              <rect
                x={left}
                y={y + 5}
                width={Math.max(2, x(r.v30) - left)}
                height="10"
                rx="1.5"
                className={r.regressed ? styles.barWarn : styles.barNew}
              />
              {r.off <= r.max && <line x1={xOff} y1={y + 2} x2={xOff} y2={y + 28} className={styles.offNotch} />}
              <text x="468" y={y + 14} className={styles.valPrimary}>
                {r.fmt(r.v30)}{" "}
                <tspan className={styles.valMuted}>/ {r.fmt(r.v22)}</tspan>
              </text>
              <text x="636" y={y + 28} textAnchor="end" className={r.regressed ? styles.deltaWarn : styles.deltaGood}>
                {r.note}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 3.</strong> High-difficulty playability across all 37 charts of Lv ≥ 13.5 (journal 71 §5.2; lower
        is better on rows 1–5). 88-dim HandCanvasV2 + inside_top_p = 0.88 slashes inner-ring muri by 56–64%, unmotivated
        slow straight slides by 58%, and boxy 1/12 touch by 73% while preserving post-slide hand alternation (90.3%).
        Trade-off: overall slide share sits at 11.8% vs 14.1% under the default safety guard (adjustable via Extra
        Slides).
      </figcaption>
    </figure>
  );
}

export function NewsFigure({ id }: { id: string }) {
  switch (id) {
    case "mpr30-aria41-ensemble":
      return <Mpr30AriaEnsembleFigure />;
    case "mpr30-dual-mode-core":
      return <Mpr30DualModeCoreFigure />;
    case "mpr30-highdiff-feel":
      return <Mpr30HighDiffFeelFigure />;
    case "mpr22-aria-subdivisions":
      return <AriaSubdivisionsFigure />;
    case "mpr22-style-mmd":
      return <StyleMmdFigure />;
    case "mpr22-handsim-biomech":
      return <BiomechFigure />;
    case "mpr22-density-constant":
      return <DensityConstantFigure />;
    default:
      return null;
  }
}
