---
title: MPR 3.0 Maestro: 200 Hz ears, 88-dim hand canvas, and zero infeasible charts
date: 2026-12-06
category: Release
summary: MPR 3.0 Maestro pairs the Aria 4.1 + 4.0 v2 ensemble (200 Hz transients + Mel-Band-RoFormer) with Embodied Sonata 3.0 Flagship (98.6M, 88-dim HandCanvasV2) — reaching 0 of 94 infeasible and 0 of 94 VM red charts, cutting high-difficulty inner-ring muri by 56–64%, and unlocking Dual-Mode rhythm plus Era and Charter controls.
motif: maestro
tone: coral
---

MPR 3.0 Maestro is now the default model on [PrisX AI Platform](https://platform.prisx.tech). It upgrades the entire generation stack — **Aria 4.1** (49.7M) ensembled 50/50 with **Aria 4.0 v2** (49.7M) and **Embodied Sonata 3.0 Flagship** (98.6M), totaling **198.1M trained parameters** on top of a ~600M pretrained audio front-end (~800M end-to-end) — while keeping `mpr-2.2` and `mpr-2.0` selectable for side-by-side comparison.

Every piece of MPR 3.0 stays 100% native to music, ring geometry, and embodied two-hand physics — zero LLMs and zero prompt hacks. We held back the **3.0** label on MPR 2.2 because overall onset F1 was still tied with MPR 2.0 and high-difficulty inner-ring conflicts remained. MPR 3.0 clears those gates on our 94-chart development set: end-to-end onset F1 climbs significantly ahead of MPR 2.2 (**0.726 vs 0.717, p = 0.0055**), both **infeasible charts (0 / 94)** and **visual-motion red flags (0 / 94)** drop to zero, hard interference falls by more than half, and high-difficulty inner-ring muri drops by **56% to 64%**. Both `confirm` and our sealed 207-song test set remain unopened until after closed-beta playtesting and preference post-training.

## 200 Hz transient ears and 3.3× more high-res audio: Aria 4.1

In MPR 2.2, 100 Hz spectrograms still smeared rapid 1/16, 1/24, and 1/32 attacks, and Mel-Band-RoFormer + CQT-HPSS features only covered the 1,758 official songs.

MPR 3.0 upgrades both the ear and the corpus:

- **200 Hz Short-Window Transients (66 dims, 5 ms hop, 21.3 ms STFT)** combining 48-bin short-window Mel, 5 ms and 10 ms multi-band positive spectral flux, high-frequency attack content, and short-window RMS — giving both Aria and Sonata crisp attack timing.
- **3.3× high-resolution audio backfill (`quality-tiers-v5`)**: we audited 12,490 community charts on timing alignment, HandSim physical playability, and community feedback, then backfilled 200 Hz Transients and CQT-HPSS across the top 4,000 community tracks (expanding high-res training audio from 1,758 to **5,758 songs** while keeping official normalization statistics frozen).
- **Independently droppable Era, Charter, and Climax conditioning**: Aria 4.1 accepts 27 official maimai generations (`00 maimai` to `26 CiRCLE PLUS`), 6 macro eras, 30 normalized canonical official charters, and a per-bar relative difficulty curve (`Δlevel`) — all dropped heavily during training so zero-control pure-audio accuracy peaks first.

On the 94-chart development set (pure audio, zero external input), **Aria 4.1** solo reaches **0.7625 expected F1 / 0.7611 threshold F1** (beating MPR 2.2's `Aria Next v3 Soup` at 0.7599 / 0.7541, **+0.70%** threshold F1). Ensembling **Aria 4.1 + Aria 4.0 v2 (50/50)** pushes pure-audio F1 to **0.7644** (high-difficulty Lv ≥ 13.5: **0.7615**, HI 1/16: **0.5609**). Feeding Aria 4.1's own predicted `Δlevel` curve back into a second pass lifts chorus density contrast purely from audio (zero ground truth, `Pearson r = 0.56–0.57`), and supplying Era, Charter, and `Δlevel` controls pushes onset F1 to **0.7787** — confirming genuine controllability without hurting default generation.

::figure mpr30-aria41-ensemble

## 88-dim HandCanvasV2 and scaling Sonata 3.0 to 98.6M

Auditing MPR 2.2's high-difficulty charts (Lv ≥ 13.5, n = 37) revealed three structural flaws that scalar hand fields could not see: **inner-ring muri** (`22.30 / 1k` taps or holds colliding with active slide bodies or final-3 skip zones), **unmotivated slow straight slides** (`0.786 / 1k`, 2.1× official, caused partly by an uncapped `inside top_p = 1.0` tail in the old decoder), and **boxy 1/12 touch clusters** (`1.076 / 1k`).

**Embodied Sonata 3.0 Flagship** (98.62M parameters: hidden 640, 4 encoder layers, 12 decoder layers, 10 heads) rebuilds the arrangement model around three upgrades:

- **Audio parity with Aria 4.1**: gated Mel-Band-RoFormer (8 pts × 132) and 200 Hz Transient (8 pts × 66) branches feed directly into the song encoder so placement hears the same crisp attacks and clean vocals as onset detection.
- **88-dim `CausalHandCanvasV2`**: doubles MPR 2.2's 44-dim comfort field into a 64-dim Hand Field v2 (explicit per-button `final3_skip` and `next_zone` danger flags, post-slide alternation memory, and 16th-stream state) plus a 24-dim 2D Visual Screen Canvas tracking active rails, endpoints, left/right balance, and clutter — computed online at inference with zero train-test drift.
- **Native multi-control & classifier-free guidance**: supports 27 official versions, 6 macro eras, 30 canonical charters, per-bar `Δlevel`, and 64-dim $D_8$-invariant pattern embeddings, trained with aggressive independent dropout so zero-control pure audio remains the sharp default.

We trained the 98.6M flagship on 12,763 charts (8,054 deduplicated beat-aligned song grids packed into 39.77 GiB fp16 shards) on Colab A100. Dual early stopping locked the global optimum at **step 8,000**: validation EMA cross-entropy reached **0.4763** (−0.0152 vs our 21.8M Mini ablation at 0.4915), note CE dropped to **0.6484** (−0.0190), and tap / slide hand accuracy hit new records (**95.29% / 91.33%**). Past step 11,000 the 98.6M model began memorizing the corpus (`0.4932` at 12k → `0.6746` at 24k). We also ran a controlled 3,000-step WSD cosine cooldown from step 8,000 with stronger regularization (`dropout = 0.22, wd = 0.16, lr = 8e-5 → 3.2e-6`); validation CE rose monotonically (`0.4763 → 0.4967`), proving step 8,000 already sits at the true data-limited generalization floor — so we shipped step 8,000 untouched.

## One checkpoint, two rhythm modes — and a slide-preserving Gold decoder

Controlled 21.8M ablations (journal 70) exposed a clean Pareto frontier between rhythm-locked decoding (**Route A**, zero Aria→Sonata onset leak) and joint autoregressive rhythm (**Route B**, longer continuous 16th streams and natural stamina). Training the 98.6M flagship in `joint` mode lets a **single checkpoint** serve both modes natively at inference:

- **Locked Precision (`rhythm_mode: "locked"`, default)**: locks BEAT/TICK timing to the Aria 4.1 + 4.0 v2 ensemble while Sonata 3.0 writes all notes, shapes, and hands. Hits **0.726 onset F1** (+0.0090 over MPR 2.2, `p = 0.0055`; precision **0.762**, +4.1%, `p = 0.0000`), **0 / 94 infeasible** (`p = 0.0253`), **0 / 94 VM red**, **7.16 / 1k** hard interference (−51%), **0.412** top-5 pattern concentration (matching official's 0.401), **20.6%** double-slide share (beating MPR 2.2's 17.4%), and **0.329 / 1k** unmotivated slow straight slides (−58%, cleaner than official's 0.374).
- **Expressive Joint (`rhythm_mode: "joint"`)**: lets Sonata 3.0 co-generate rhythm and placement (`prior_logit_bias = +1.10`). Hits **0.725 onset F1** (`p = 0.0260`), **5.15 NPS** (matching official's 5.18), **0 / 94 infeasible**, **5.71 / 1k** hard interference (−61%), **8.12 / 1k** high-difficulty inner-ring muri (−64%), **0.024 / 1k** touch overlap (−97%), **11.40-note** mean 16th streams, and **58.4%** star-stream share (beating MPR 2.2's 58.0%).

::figure mpr30-dual-mode-core

Our first 4-candidate production decoder revealed a subtle regression: applying `inner_muri_penalty = 1.2` across all note heads (including slides) and weighting unnormalized `0.25 × inner_muri` in ranking accidentally rewarded charts with fewer slides, dragging slide share down from 14.1% to 8.5–9.5%. Fixing both — lowering `inner_muri_penalty` to **0.55 on taps and holds only** (never penalizing slide logits) and adding a **median slide-share guard** to candidate selection — restored expressive slide choreography (**11.8%** slide share, **20.6%** double-slides, **58.4%** star streams) while keeping **0 / 94 infeasible** on both modes.

::figure mpr30-highdiff-feel

## Honest caveats and what comes next

We keep every trade-off on the record alongside the wins:

- **Slide share under the safety guard still sits below official (`11.8%` vs official `15.1%` / single-pass `14.2%`)**: players who prefer heavier star choreography can choose the **Extra Slides** preset or lower `inner_muri_penalty` (`0.25`).
- **Locked Precision is slightly leaner in NPS (`4.70` vs official `5.18`)**: because onset precision climbs to `0.762`. Switch to **Expressive Flow (`joint`)** (`5.15 NPS`, `11.40`-note 16th streams) whenever you want full continuous stamina.
- **Closed-beta human playtesting comes before post-training**: we are serving **MPR 3.0 Base** live today to collect real player feedback across unseen songs before running Milestone 6 (same-slide-count stratified DPO). Both `confirm` and the sealed 207-song test set remain untouched.

## Now live on PrisX AI Platform

MPR 3.0 Maestro is live now on [PrisX AI Platform](https://platform.prisx.tech) as the default model (`mpr-3.0`) in both the Playground and `POST /v1/charts`. Pick one of four presets (**Gold Precision**, **Expressive Flow**, **Extra Slides**, **Chorus Climax**), toggle between **Locked Precision** and **Expressive Joint**, optionally steer toward any of **6 official eras**, **27 maimai versions**, or **30 canonical official charters**, or adjust any of the 7 fine-tuning sliders. Our warm persistent GPU worker and SHA-256 audio feature cache automatically reuse features across models, so comparing `mpr-3.0`, `mpr-2.2`, and `mpr-2.0` on the same song skips heavy audio extraction.
