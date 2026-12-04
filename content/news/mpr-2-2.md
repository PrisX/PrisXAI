---
title: MPR 2.2: embodied hands, cleaner ears, and tunable charts
date: 2026-12-03
category: Release
summary: MPR 2.2 pairs Aria Next v3 (Mel-Band-RoFormer vocals, 49.2M) with Embodied Sonata Next v2 (55.1M) — sweeping all five style families (MMD 0.54), cutting high-difficulty hand teleports by 78%, and shipping with player-tunable controls on PrisX AI Platform.
motif: ring
tone: saffron
---

MPR 2.2 is now the default model on [PrisX AI Platform](https://platform.prisx.tech). It upgrades both trained halves of the pipeline — **Aria Next v3** (49.2M parameters) and **Embodied Sonata Next v2** (55.1M parameters), totaling **104.2M trained parameters** on top of a ~600M pretrained audio front-end (~704M end-to-end) — while keeping `mpr-2.0` selectable for side-by-side comparison.

We are calling this release **2.2**, not 3.0. Both halves delivered clear breakthroughs on our 94-chart development set and won all three level-15.0 boss tracks in blind playtesting, yet two honest gaps remain before a major version jump: overall onset F1 sits statistically tied with MPR 2.0 (0.715 vs 0.718), and our sealed 207-song test set remains untouched for the next architectural generation.

## Cleaner ears: Mel-Band-RoFormer and Aria Next v3

In MPR 2.0, onset accuracy dropped by more than four points on pure-instrumental and electronic boss songs compared to vocal tracks. HTDemucs left vocal bleed inside accompaniment stems, and coarse time pooling blurred rapid 1/12 triplets and 1/32 streams.

Aria Next v3 addresses both bottlenecks directly:

- **Mel-Band-RoFormer vocal separation (228.2M)** extracted across all 1,758 official songs (35.1× real-time on a single GPU) alongside CQT-HPSS harmonic/percussive features, giving the listener crisp separation between voice, melodic synths, and sharp drum transients.
- **Axial Time-Frequency RoFormer + 4-phase Sub-Pixel 1D Upsampling** (49.2M parameters) with a single-model weight-space soup (`soup.pt`), eliminating multi-pass refinement while running faster at inference (`refine=0`).

On the 94-chart development set (solo, zero forced plan), Aria Next v3 lifts overall oracle F1 from 0.744 to **0.774 (+3.04%)**, pushes offbeat F1 to **0.640 (+2.07%)**, jumps **+6.26%** on 1/12 triplets (0.469 to **0.532**), and cuts the low-vocal gap nearly in half (**−4.27% to −2.28%**).

::figure mpr22-aria-subdivisions

## Two hands inside the decoder: Embodied Sonata Next v2

Our [previous update](/news/handsim-2-and-playtest-loop) showed that running HandSim 2.0 only as a post-hoc reranker improved hand flow but biased selection against slides (dropping slide share from 12.3% to 9.3% and hurting style distance). The real fix was bringing hand embodiment inside the decoder itself.

Embodied Sonata Next v2 (55.1M parameters) feeds a **44-dimensional causal two-hand and slide-occupancy comfort field** into every autoregressive decoding step, paired with factored `tap_hand` and `slide_hand` prediction heads. During inference, each predicted hand commits directly into the exact same `CausalHandTracker` used during training — zero train-test drift. We also centered per-type prior bias (so scaling expressiveness boosts DX Touch rather than suppressing rare note types) and filtered 2,196 misaligned community charts from training.

Validation cross-entropy reached a new all-time best of **0.4463** (note CE 0.6103, tap-hand accuracy **95.7%**, slide-hand accuracy **92.0%**).

## Fixing a 25× survival-bias bug and calibrating density

Our first 94-chart decode of Sonata Next v2 looked strangely broken: high-difficulty bad jacks spiked to 21.5 per 1,000 notes. Auditing the KV decoder revealed a subtle indexing bug in `prior_surv`: the remaining-onset survival sum included `j >= current` — counting the tick the model had **just placed**. Right after placing the only real note in a beat, the decoder still saw a −2.5 to −3.0 phantom penalty against `BEAT` (25× the true remaining survival), forcing hallucinated follow-up notes and same-button jacks.

Switching extra `beat_prior_scale` to strictly future floor-cleaned ticks (`strict_future_surv`, bit-identical to training at scale 1.0) immediately cut bad jacks by 78% and drove style distance to a new record. A blind test on *PANDORA PARADOXXX* (Lv 15.0) then exposed one remaining calibration shift: Aria Next v3's sharper probabilities made `prior_logit_bias = 0` under-recall moderate-confidence fast runs (`p ∈ [0.25, 0.45]`). Adding zero-point calibration (`prior_logit_bias = +1.10`, rhythm temperature `0.82`) restored full boss-level stamina without reintroducing jacks.

::figure mpr22-style-mmd

On all 94 development charts (no reranking, `@offline`), MPR 2.2 reaches **Style MMD 0.54** — sweeping all **5 of 5 style families** against MPR 2.0 (`0.64`) and sitting comfortably inside the official split-half spread (`0.74`). Chorus over-copying drops from MPR 2.0's statistically significant `+0.105` down to `+0.057` (confidence interval includes zero).

::figure mpr22-handsim-biomech

Across all 37 high-difficulty charts (Lv ≥ 13.5), Embodied Sonata Next v2 cuts **hand teleports by 78%** (`0.0470 → 0.0105`, cleaner than official charts' `0.0125`), slashes **bad fast jacks by 41%** (`15.30 → 9.00 / 1k`), lowers awkward fast transitions (`0.674 → 0.622`, beating official `0.701`), and improves HandSim IOC awkwardness from `+0.130` to **`−0.013`**.

::figure mpr22-density-constant

High-difficulty density rises to **6.18 NPS** (97% of official's 6.37), 32nd-note share nearly doubles (**1.6% → 3.1%**), slides climb toward official (**12.3% → 13.7%**), DX Touch rises **+33%** with **zero touch jacks**, and estimated chart constant MAE beats MPR 2.0 in every difficulty bracket (overall `0.64 → 0.57`; Lv 14.5–15 `0.47 → 0.40`; *PANDORA PARADOXXX* 15.0 rises from `14.04` to **`14.49`** against official's `14.44`).

## Blind playtesting, and honest caveats

We built an anonymized 8-track A/B pack comparing MPR 2.2 against MPR 2.0 on the exact same detected beat grids (4 external favorites + 4 dev benchmarks). In blind playtesting, MPR 2.2 won **3 of 3 level-15.0 boss tracks** (*Cross†Over*, *夢想ファンタジー*, and *PANDORA PARADOXXX*) with noticeably cleaner hand flow and harder, more authentic stamina; tied MPR 2.0 on *刻ト詩 (Sped Up 14.0)*; and wrote a fun chorus on *櫻ノ詩 (Speed Up 14.3)* that felt slightly sparse on fine rapid subdivisions compared to personal preference.

We also keep our failures and trade-offs on the record:

- **Overall onset F1 is tied, not ahead:** `0.715` (`first` candidate `0.717`) vs MPR 2.0's `0.718` (`p = 0.13`). Recall improved (`0.716 → 0.726`) and low-vocal tracks moved ahead (`0.721 → 0.724`), while precision eased slightly after density calibration.
- **Slide prep rush ticked up:** `0.033 → 0.042` on Lv ≥ 13.5 charts, moving alongside the +12% increase in slide share.
- **One VM red flag remains:** 1 of 94 dev charts still triggered a visual-motion red flag (tied with MPR 2.0; 0 infeasible groups, 0 touch jacks).
- **Development set only:** all metrics above are on the 94-chart development split. Both `confirm` and the 207-song sealed test set remain unopened.

## Now live on Platform — with tunable chart controls

That playtest observation on *櫻ノ詩* — wanting extra 1/16 and 1/32 detail in a fast chorus without distorting the rest of the model — led directly to a new feature on [PrisX AI Platform](https://platform.prisx.tech): **Chart Tuning**.

MPR 2.2 starts on our **Recommended** default, and lets players either pick a one-click preset (**Recommended**, **Dense & crisp**, **Smooth & clean**, **Expressive DX**) or fine-tune six plain-language knobs (`prior_logit_bias`, `fine_subdivision_bias`, `prior_gamma`, `rhythm_temperature`, `type_prior_scale`, `tap_jack_penalty`) via the Playground or `POST /v1/charts`. On the backend, a new warm persistent GPU worker and SHA-256 audio feature cache make iterating on tuning controls or extra difficulties for the same song over 3× faster. `mpr-2.0` stays available anytime in both the Playground and API.
