---
title: MPR 2.5: ChoreoBase v2, 17-sensor physics, and an in-browser player
date: 2026-12-10
category: Release
summary: MPR 2.5 pairs Aria 4.1 (200 Hz Transients + Mel-Band-RoFormer) with clean-slate ChoreoBase v2 Flagship (60.1M) — cutting HandSim 3.0 infeasible spots by 74% vs official charts on all 94 dev charts, running 6× faster with native CUDA Graphs, and shipping an embedded chart player on PrisX AI Platform.
motif: choreo
tone: coral
---

MPR 2.5 is now the default model on [PrisX AI Platform](https://platform.prisx.tech). It pairs **Aria 4.1** (Mel-Band-RoFormer clean vocals + 200 Hz transient features) with **ChoreoBase v2 Flagship** (**60.1M** parameters), a clean-slate autoregressive decoder built from scratch to fix the hand-flow, slide-choreography, and real-cabinet playability limits we hit in earlier generations. Both `mpr-2.2` and `mpr-2.0` remain selectable for side-by-side comparison.

We are shipping this as **MPR 2.5**, not 3.0, and we are deliberately pausing post-training (SFT / RLHF) until players stress-test the new pretrained base. After withdrawing our earlier 3.0 candidate and auditing why incremental patches plateaued, we concluded that post-training cannot repair a weak base representation: the pretrained model itself had to learn slide structure, two-hand roles, and real-cabinet sensor timing natively. Our sealed 207-song test set remains unopened.

## Clean-slate ChoreoBase v2: Slide-First, explicit hands, and 17-sensor physics

Previous Sonata models wrote notes strictly in chronological order and relied on auxiliary heads or post-hoc rerankers to guess how two hands would resolve a slide. On real arcade cabinets, that broke down in three ways: slides felt repetitive or tangled with concurrent taps, taps landed inside the 6-frame (100 ms) pre-judgment window of an upcoming slide start (*inner-muri*), and Touch Holds or silent song outros occasionally produced artifacts.

ChoreoBase v2 replaces that representation from the ground up inside a 60.1M encoder-decoder (`d = 512`, `4 + 12` layers, `395`-token vocabulary, EMA weights):

- **2-Bar Slide-First token ordering:** within every 2-bar phrase, sweeping slide arcs are emitted ahead of simultaneous taps and touch notes, so the decoder always knows which sensors and which hand are committed to an active slide before placing accompanying patterns.
- **Explicit two-hand tokens (`L_*`, `R_*`, `SWEEP_L`, `SWEEP_R`):** tap hand and delayed-slide sweep hand are first-class tokens inside the autoregressive stream rather than side predictions, reaching **88.5%** validation sweep-hand accuracy and **65.7%** start-hand accuracy with zero train-decode state drift.
- **Real-cabinet 17-sensor + 6-frame `ArcadeState`:** every decoding step tracks live occupancy across `A1–A8`, `B1–B8`, and `C`, including the 6-frame pre-slide judgment window, active-sensor skip hazards, release-order traps, native `thold_end` Touch Hold non-overlap, and beat-level acoustic outro decay.

::figure mpr25-architecture

## Fixing rhythm flattening, Modern DX Cooldown, and full 94-chart dev audit

Our first clean-slate v1 training run exposed two severe failure modes: overly aggressive onset prior scaling (`prior_scale > 1.6`) crushed moderate-confidence 1/16 runs (`p ∈ [0.30, 0.45]`) into monotone quarter-note phrasing, and low regularization caused rhythm cross-entropy to overfit 3× faster than placement.

ChoreoBase v2 resolved both cleanly: stronger regularization (`weight_decay = 0.15`, `dropout = 0.18`, `arcade_dropout = 0.15`), tail-only outro energy cues (stopping bar-level copy-paste loops while keeping silent-outro cutoff intact), a **Modern DX Cooldown** at step 9,800 (`best_late_ema.pt`, Step 10,000), and **decoupled onset prior decoding** (`prior_scale = 1.15`, `beat_prior_scale = 1.75`, `slide_prior_scale = 1.0`, `rhythm_temp = 0.85`, `top_p = 0.95`).

::figure mpr25-arcade-safety

On all **94 development charts** (`eval_dev94_mpr25.json`, single candidate, zero post-training), shipped MPR 2.5 (Step 10,000) beats official charts across every real-cabinet sensor and hand-biomechanics metric: **0.37 vs 1.40** HandSim 3.0 infeasible spots per chart (**−74%**), **0.312 vs 0.422** HandSim 3.0 awkwardness (**−26%**), **0.68 vs 4.16** visual-motion overloads (**−84%**), **1.64 vs 3.01 / 1k** release-order traps (**−46%**), **15.6 vs 23.9 / 1k** active-sensor skips (**−35%**), **15.75 vs 18.91 / 1k** hard collisions (**−17%**), **4.39 vs 4.51 / 1k** 6-frame pre-slide inner-muri, **0.00** Touch Hold overlaps, and **0.00** tiny broken holds (vs official `1.35`).

::figure mpr25-choreo-metrics

Comparing Step 10,000 against our Step 8,000 pre-cooldown checkpoint across the exact same **94 development charts**: onset F1 climbs from `0.707` to **0.713** (`ratio = 1.03`), 16th-note stream share rises from `8.0%` to **9.5%**, DX Touch more than doubles (**1.3% → 3.0%**), unique slide-shape ratio reaches **27.5%** (matching official's `27.8%`), chord rate sits right on official (**28.4% vs 28.7%**), and HandSim 3.0 infeasible spots fall **−63%** (`1.00 → 0.37`).

## Lossless inference acceleration: bucketed CUDA Graphs and multi-difficulty batching

At 60.1M parameters, single-step eager PyTorch KV decoding spent over 90% of wall time in Python dispatch overhead (`13.57 ms/step`). In MPR 2.5 we added **bucketed native `torch.cuda.CUDAGraph()`** single-step KV decoding (exact `0.000000` max logit diff vs eager) alongside **multi-difficulty batched decoding**, cutting per-step KV latency **6.4×** (`13.57 ms → 2.13 ms/step`; `4,768 tok/s` at batch 12) and shrinking full 94-chart dev evaluation from ~76 minutes down to **4.6 minutes** (16.4× faster). Requesting multiple difficulties on Platform (e.g., EXPERT + MASTER + Re:MASTER) now decodes them in a single GPU batch.

## Playtesting, and honest caveats before Stage-2 SFT

In direct playtesting on *Cross†Over* (`MASTER 14.2`, decoupled dense decode), Step 10,000 decisively outperformed Step 8,000 on both slide choreography and second-chorus phrasing (**689 / 739** Aria 4.1 peaks matched, `AriaF1 = 0.835`, **19.5%** 16th-note runs, **0** HandSim 3.0 infeasible spots, **0** Touch Hold overlaps, **0** outro orphan notes).

Because MPR 2.5 is a pure pretrained base model (zero SFT or RLHF), we are keeping its open gaps squarely on the record — and using them to design our upcoming Stage-2 SFT roadmap:

- **Re:MASTER vs MASTER differentiation is still too subtle:** on some songs, Re:MASTER does not yet escalate difficulty or structural contrast cleanly above MASTER. Explicit difficulty-style conditioning (EXPERT vs MASTER vs Re:MASTER writing conventions) is our top Stage-2 SFT target.
- **Peak 16th-note density and DX Touch still trail official charts:** across 94 dev charts, 16th-stream share (`9.5%` vs `13.3%`), slide share (`11.1%` vs `15.1%`), and DX Touch (`3.0%` vs `6.5%`) leave clear headroom for Stage-2 SFT. On Platform, players can switch to the **Dense chorus** preset or nudge `prior_logit_bias` upward.
- **6-frame inner-muri ticked up with Step 10k density:** `2.90 → 4.39 / 1k` alongside higher onset recall and 16th runs (still below official's `4.51 / 1k`, and tunable via `pre6f_penalty` or the **Arcade clean** preset).
- **Development set only:** all metrics above come from the 94-chart development split (`eval_dev94_mpr25.json`). Both `confirm` and the 207-song sealed test set remain untouched.

## Preview charts directly in your browser on Platform

Alongside `mpr-2.5` (with four one-click presets — **Recommended**, **Dense chorus**, **Arcade clean**, **Expressive flow** — and six real-cabinet tuning knobs), [PrisX AI Platform](https://platform.prisx.tech) now ships an **in-browser Chart Preview player**.

Every completed chart page (and Playground result) now features a **Preview chart** button that opens a clean modal dialog right inside the console. It unpacks your finished `.zip` (`maidata.txt` + `track.mp3`) locally in the browser and focuses strictly on what you need to inspect a chart fast: **Play / Pause**, **Restart**, **Timeline scrubbing**, **Playback speed**, and **Difficulty switching** (with `Space`, `←/→`, and `R` shortcuts).

The embedded player is powered by a trimmed, iframe-isolated build of [**Web mai Chart X**](https://github.com/Susuy0725/web-mai-chart-x) by **Susuy0725**, licensed under the **GNU General Public License v3.0** (preserving its upstream acknowledgments to MajdataViewAlpha, MajdataView, MajdataPlay, and MajdataViewX). Full GPL-3.0 license and attribution notices are bundled directly with the player on Platform.
