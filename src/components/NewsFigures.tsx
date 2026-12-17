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

function Mpr25ArchitectureFigure() {
  const stages = [
    {
      x: 16,
      w: 184,
      tag: "1 · Ears",
      title: "Aria 4.1 Prior",
      lines: ["Mel-Band-RoFormer vocals", "200 Hz Transients + CQT", "13-ch beat-grid onsets"],
    },
    {
      x: 226,
      w: 188,
      tag: "2 · Choreography",
      title: "ChoreoBase v2 (60.1M)",
      lines: ["2-Bar Slide-First ordering", "Explicit L_/R_ & SWEEP", "Modern DX Cooldown (10k)"],
    },
    {
      x: 440,
      w: 184,
      tag: "3 · Cabinet State",
      title: "17-Sensor ArcadeState",
      lines: ["A1–A8 / B1–B8 / C live map", "6-frame (100 ms) pre-slide", "0 Touch Hold overlap"],
    },
  ];

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>MPR 2.5 clean-slate architecture (zero post-training)</h3>
      </div>

      <svg
        viewBox="0 0 640 166"
        className={styles.svg}
        role="img"
        aria-label="Three-stage diagram of MPR 2.5: Aria 4.1 audio front-end feeding ChoreoBase v2 60.1M with 2-Bar Slide-First and explicit two-hand tokens, synchronized with a 17-sensor 6-frame ArcadeState loop."
      >
        {stages.map((s, idx) => (
          <g key={s.title}>
            <rect
              x={s.x}
              y="14"
              width={s.w}
              height="108"
              rx="8"
              fill="none"
              stroke="currentColor"
              strokeOpacity={idx === 1 ? 0.42 : 0.2}
              strokeWidth={idx === 1 ? 1.5 : 1}
            />
            <text x={s.x + 14} y="34" className={styles.axisLabel}>
              {s.tag}
            </text>
            <text x={s.x + 14} y="54" className={styles.rowLabelBold}>
              {s.title}
            </text>
            {s.lines.map((line, li) => (
              <text key={line} x={s.x + 14} y={76 + li * 16} className={styles.valMuted}>
                {line}
              </text>
            ))}
            {idx < 2 && (
              <path
                d={`M ${s.x + s.w + 4} 68 L ${stages[idx + 1].x - 4} 68 M ${stages[idx + 1].x - 9} 63 L ${stages[idx + 1].x - 4} 68 L ${stages[idx + 1].x - 9} 73`}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        ))}

        {/* Causal feedback loop from ArcadeState back to ChoreoBase v2 */}
        <path
          d="M 532 122 L 532 146 L 320 146 L 320 124 M 315 129 L 320 124 L 325 129"
          fill="none"
          stroke="var(--coral)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="426" y="160" textAnchor="middle" className={styles.axisLabel}>
          exact same ArcadeState updated during training &amp; decoding (0.0 train-decode drift)
        </text>
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 1.</strong> MPR 2.5 replaces post-hoc hand guessing with an explicit token-level choreography
        stream: slides are planned first across 2-bar phrases, each tap and sweep commits its hand (L/R), and the
        17-sensor 6-frame cabinet state feeds back identically in training and inference.
      </figcaption>
    </figure>
  );
}

function Mpr25ArcadeSafetyFigure() {
  const rows = [
    {
      label: "HandSim 3.0 infeasible / chart",
      v25: 0.37,
      off: 1.4,
      max: 1.65,
      fmt: (n: number) => n.toFixed(2),
      note: "−74% vs Official",
    },
    {
      label: "HandSim 3.0 awkwardness",
      v25: 0.312,
      off: 0.422,
      max: 0.5,
      fmt: (n: number) => n.toFixed(3),
      note: "−26% vs Official",
    },
    {
      label: "VM visual overload / chart",
      v25: 0.68,
      off: 4.16,
      max: 4.8,
      fmt: (n: number) => n.toFixed(2),
      note: "−84% vs Official",
    },
    {
      label: "Release-order traps (/1k)",
      v25: 1.64,
      off: 3.01,
      max: 3.6,
      fmt: (n: number) => n.toFixed(2),
      note: "−46% vs Official",
    },
    {
      label: "Active-sensor skips (/1k)",
      v25: 15.6,
      off: 23.9,
      max: 27.0,
      fmt: (n: number) => n.toFixed(1),
      note: "−35% vs Official",
    },
    {
      label: "Hard collisions (/1k)",
      v25: 15.75,
      off: 18.91,
      max: 22.0,
      fmt: (n: number) => n.toFixed(2),
      note: "−17% vs Official",
    },
    {
      label: "6-frame inner-muri (/1k)",
      v25: 4.39,
      off: 4.51,
      max: 5.5,
      fmt: (n: number) => n.toFixed(2),
      note: "−3% vs Official",
    },
  ];

  const left = 196;
  const width = 270;
  const rowH = 42;
  const top = 16;
  const h = top + rows.length * rowH + 12;

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>17-sensor real-cabinet audit (94 dev charts, lower is better)</h3>
        <div className={styles.legend} aria-hidden="true">
          <span>
            <i className={styles.swatchNew} /> ChoreoBase v2 (60.1M, 1 cand.)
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
        aria-label="Real-cabinet 17-sensor physics comparison of ChoreoBase v2 against official charts across 94 development charts."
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
              <rect x={left} y={y + 16} width={Math.max(2, xOff - left)} height="6" rx="1.5" className={styles.barOld} />
              <rect x={left} y={y + 4} width={Math.max(2, x(r.v25) - left)} height="10" rx="1.5" className={styles.barNew} />
              <line x1={xOff} y1={y + 2} x2={xOff} y2={y + 25} className={styles.offNotch} />
              <text x="480" y={y + 14} className={styles.valPrimary}>
                {r.fmt(r.v25)} <tspan className={styles.valMuted}>/ {r.fmt(r.off)}</tspan>
              </text>
              <text x="636" y={y + 27} textAnchor="end" className={styles.deltaGood}>
                {r.note}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 2.</strong> Full 94-chart development split audit of the shipped MPR 2.5 checkpoint (
        <code>eval_dev94_mpr25.json</code>, Step 10,000, single candidate, zero post-training) under our 17-sensor
        6-frame cabinet simulator and HandSim 3.0. MPR 2.5 beats official charts across every safety and hand-flow
        metric while keeping chord rate (28.4% vs 28.7%) and unique slide shapes (27.5% vs 27.8%) right on official.
      </figcaption>
    </figure>
  );
}

function Mpr25ChoreoMetricsFigure() {
  const cards = [
    {
      k: "Onset F1 (all 94 dev, 1 cand.)",
      v25: "0.713",
      vPrev: "0.707 (8k)",
      ref: "Ratio 1.03 · zero rerank",
      pctNow: 91,
      pctPrev: 88,
    },
    {
      k: "16th-note stream share (94 dev)",
      v25: "9.5%",
      vPrev: "8.0% (8k)",
      ref: "Official: 13.3%",
      pctNow: 71,
      pctPrev: 60,
    },
    {
      k: "DX Touch share (94 dev)",
      v25: "3.0%",
      vPrev: "1.3% (8k)",
      ref: "2.3× jump · Official 6.5%",
      pctNow: 46,
      pctPrev: 20,
    },
    {
      k: "Unique slide shapes (94 dev)",
      v25: "27.5%",
      vPrev: "25.7% (8k)",
      ref: "Official: 27.8%",
      pctNow: 99,
      pctPrev: 92,
    },
    {
      k: "Touch Hold overlaps & tiny holds",
      v25: "0.00",
      vPrev: "0.00 (8k)",
      ref: "0 / 94 charts (Off. 1.35 tiny)",
      pctNow: 100,
      pctPrev: 100,
    },
    {
      k: "Single-step KV latency (CUDAGraph)",
      v25: "2.13 ms",
      vPrev: "13.57 ms",
      ref: "6.4× faster · 0.000000 diff",
      pctNow: 16,
      pctPrev: 100,
    },
  ];

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>Step 10k Modern DX Cooldown lift &amp; CUDA Graph speedup (94 dev charts)</h3>
      </div>

      <div className={styles.metricGrid}>
        {cards.map((m) => (
          <div key={m.k} className={styles.metricCard}>
            <span className={styles.metricLabel}>{m.k}</span>
            <div className={styles.metricNums}>
              <strong className={styles.metricNow}>{m.v25}</strong>
              <span className={styles.metricWas}>vs {m.vPrev}</span>
            </div>
            <div className={styles.miniBars} aria-hidden="true">
              <span className={styles.miniTrack}>
                <i className={styles.miniFillNew} style={{ width: `${m.pctNow}%` }} />
              </span>
              <span className={styles.miniTrack}>
                <i className={styles.miniFillOld} style={{ width: `${m.pctPrev}%` }} />
              </span>
            </div>
            <span className={styles.metricRef}>{m.ref}</span>
          </div>
        ))}
      </div>

      <figcaption className={styles.caption}>
        <strong>Fig. 3.</strong> Full 94-chart development split comparison of shipped Step 10,000 (
        <code>eval_dev94_mpr25.json</code>) against Step 8,000 (<code>eval_dev94_best_ema.json</code>), plus lossless
        native CUDA Graph KV decode benchmark on GPU (<code>max_diff = 0.000000</code>).
      </figcaption>
    </figure>
  );
}

function Sonata41ArchitectureFigure() {
  const stages = [
    {
      x: 16,
      w: 184,
      tag: "1 · Acoustics",
      title: "Aria 4.1 Prior",
      lines: ["Mel-Band-RoFormer vocals", "200 Hz Transients + CQT", "MuQ-L8 + 13-ch onsets"],
    },
    {
      x: 226,
      w: 188,
      tag: "2 · Decoder (124M)",
      title: "Sonata 4.1 SFT / Base",
      lines: ["4-Bar Slide-First ordering", "4-Layer FiLM phrase plan", "Explicit L_/R_ & SWEEP"],
    },
    {
      x: 440,
      w: 184,
      tag: "3 · Cabinet Physics",
      title: "33-Sensor ArcadeStateV4",
      lines: ["HandSim 3.0 kinematics", "Strict Slide Auditor", "0/16 infeasible & overload"],
    },
  ];

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>Sonata 4.1 architecture (123.95M decoder + 33-sensor physics)</h3>
      </div>

      <svg
        viewBox="0 0 640 166"
        className={styles.svg}
        role="img"
        aria-label="Three-stage diagram of Sonata 4.1: Aria 4.1 acoustic front-end feeding the 124M 4-Bar Slide-First Sonata 4.1 decoder, synchronized with 33-sensor ArcadeStateV4, HandSim 3.0, and Strict Slide Auditor."
      >
        {stages.map((s, idx) => (
          <g key={s.title}>
            <rect
              x={s.x}
              y="14"
              width={s.w}
              height="108"
              rx="8"
              fill="none"
              stroke="currentColor"
              strokeOpacity={idx === 1 ? 0.45 : 0.2}
              strokeWidth={idx === 1 ? 1.5 : 1}
            />
            <text x={s.x + 14} y="34" className={styles.axisLabel}>
              {s.tag}
            </text>
            <text x={s.x + 14} y="54" className={styles.rowLabelBold}>
              {s.title}
            </text>
            {s.lines.map((line, li) => (
              <text key={line} x={s.x + 14} y={76 + li * 16} className={styles.valMuted}>
                {line}
              </text>
            ))}
            {idx < 2 && (
              <path
                d={`M ${s.x + s.w + 4} 68 L ${stages[idx + 1].x - 4} 68 M ${stages[idx + 1].x - 9} 63 L ${stages[idx + 1].x - 4} 68 L ${stages[idx + 1].x - 9} 73`}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        ))}

        <path
          d="M 532 122 L 532 146 L 320 146 L 320 124 M 315 129 L 320 124 L 325 129"
          fill="none"
          stroke="var(--coral)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="426" y="160" textAnchor="middle" className={styles.axisLabel}>
          exact 33-sensor ArcadeStateV4 shared between training &amp; decoding (4-bar rewind safe)
        </text>
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 1.</strong> Sonata 4.1 doubles the planning horizon to 4-bar Slide-First phrases inside a 124M
        decoder, enforcing stacked-branch, 120 ms slide-start clearance, and sub-65 ms teleport guards directly during
        autoregressive decoding.
      </figcaption>
    </figure>
  );
}

function Sonata41EvalV21Figure() {
  const rows = [
    {
      label: "HandSim 3.0 awkwardness (p50)",
      sft: 0.29,
      base: 0.299,
      gt: 0.403,
      max: 0.46,
      fmt: (n: number) => n.toFixed(3),
      note: "−28% vs GT",
    },
    {
      label: "Worst 4-bar peak awk (p50)",
      sft: 1.197,
      base: 1.46,
      gt: 3.214,
      max: 3.6,
      fmt: (n: number) => n.toFixed(3),
      note: "−63% vs GT",
    },
    {
      label: "Strict slide defects (p50 / chart)",
      sft: 5.05,
      base: 10.78,
      gt: null as number | null,
      max: 12.5,
      fmt: (n: number) => n.toFixed(2),
      note: "−53% vs Base",
    },
    {
      label: "Onset alignment F1 (p50)",
      sft: 0.715,
      base: 0.704,
      gt: 1.0,
      max: 1.05,
      fmt: (n: number) => n.toFixed(3),
      note: "+0.011 vs Base",
    },
    {
      label: "Curved & compound slides (%)",
      sft: 36.0,
      base: 31.8,
      gt: 38.2,
      max: 44.0,
      fmt: (n: number) => `${n.toFixed(1)}%`,
      note: "near GT 38.2%",
    },
  ];

  const left = 204;
  const width = 262;
  const rowH = 44;
  const top = 16;
  const h = top + rows.length * rowH + 14;

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>Eval v2.1 across 16 Modern DX songs (0/16 infeasible · 0/16 overload)</h3>
        <div className={styles.legend} aria-hidden="true">
          <span>
            <i className={styles.swatchNew} /> Sonata 4.1 SFT
          </span>
          <span>
            <i className={styles.swatchOld} /> Sonata 4.1 Base
          </span>
          <span>
            <i className={styles.tickRef} /> Official Human GT
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 640 ${h}`}
        className={styles.svg}
        role="img"
        aria-label="Eval v2.1 benchmark comparing Sonata 4.1 SFT against Sonata 4.1 Base and Official Human GT across 16 modern DX songs."
      >
        {rows.map((r, i) => {
          const y = top + i * rowH;
          const x = (v: number) => left + (v / r.max) * width;
          return (
            <g key={r.label}>
              {i > 0 && <line x1="0" y1={y - 6} x2="640" y2={y - 6} className={styles.rowRule} />}
              <text x="0" y={y + 18} className={styles.rowLabel}>
                {r.label}
              </text>
              <rect x={left} y={y + 17} width={Math.max(2, x(r.base) - left)} height="7" rx="1.5" className={styles.barOld} />
              <rect x={left} y={y + 4} width={Math.max(2, x(r.sft) - left)} height="10" rx="1.5" className={styles.barNew} />
              {r.gt !== null && <line x1={x(r.gt)} y1={y + 2} x2={x(r.gt)} y2={y + 27} className={styles.offNotch} />}
              <text x="478" y={y + 14} className={styles.valPrimary}>
                {r.fmt(r.sft)} <tspan className={styles.valMuted}>/ {r.fmt(r.base)}</tspan>
              </text>
              <text x="636" y={y + 28} textAnchor="end" className={styles.deltaGood}>
                {r.note}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className={styles.caption}>
        <strong>Fig. 2.</strong> Clean 16-song Modern DX Eval v2.1 suite (<code>eval_v2_sft_s800_v2.json</code> vs{" "}
        <code>eval_v21_mpr41_base_s3000.json</code>). Both models achieve 0/16 infeasible charts, 0/16 overloads, and
        0.00% median sub-40 ms micro-jacks; Stage-2 SFT halves strict slide defects and raises curved/compound slide
        richness to 36.0%.
      </figcaption>
    </figure>
  );
}

function Sonata41RlhfLoopFigure() {
  const tiers = [
    {
      k: "Tier 1 · Blind A/B Vote",
      now: "+$1.00",
      was: "1× base",
      ref: "Watch ≥ 3s each · preference + tags",
      pctNow: 10,
      pctPrev: 10,
    },
    {
      k: "Tier 2 · Edit from A or B",
      now: "+$5.00",
      was: "5× reward",
      ref: "Fix 4-bar simai · instant preview + HS3",
      pctNow: 50,
      pctPrev: 10,
    },
    {
      k: "Tier 3 · Scratch Rewrite",
      now: "+$10.00",
      was: "10× reward",
      ref: "Original 4-bar chart · lossless DPO pair",
      pctNow: 100,
      pctPrev: 10,
    },
  ];

  return (
    <figure className={styles.figure}>
      <div className={styles.head}>
        <h3 className={styles.title}>RLHF Arena tiered credit rewards (no daily cap)</h3>
      </div>

      <div className={styles.metricGrid}>
        {tiers.map((m) => (
          <div key={m.k} className={styles.metricCard}>
            <span className={styles.metricLabel}>{m.k}</span>
            <div className={styles.metricNums}>
              <strong className={styles.metricNow}>{m.now}</strong>
              <span className={styles.metricWas}>{m.was}</span>
            </div>
            <div className={styles.miniBars} aria-hidden="true">
              <span className={styles.miniTrack}>
                <i className={styles.miniFillNew} style={{ width: `${m.pctNow}%` }} />
              </span>
            </div>
            <span className={styles.metricRef}>{m.ref}</span>
          </div>
        ))}
      </div>

      <figcaption className={styles.caption}>
        <strong>Fig. 3.</strong> Counterfactual 4-bar RLHF loop on PrisX AI Platform. Every pre-generated clip preserves
        exact prefix tokens and audio alignment on the origin so human votes and live simai fixes export cleanly into
        DPO training JSONL.
      </figcaption>
    </figure>
  );
}

export function NewsFigure({ id }: { id: string }) {
  switch (id) {
    case "sonata41-architecture":
      return <Sonata41ArchitectureFigure />;
    case "sonata41-eval-v21":
      return <Sonata41EvalV21Figure />;
    case "sonata41-rlhf-loop":
      return <Sonata41RlhfLoopFigure />;
    case "mpr25-architecture":
      return <Mpr25ArchitectureFigure />;
    case "mpr25-arcade-safety":
      return <Mpr25ArcadeSafetyFigure />;
    case "mpr25-choreo-metrics":
      return <Mpr25ChoreoMetricsFigure />;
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
