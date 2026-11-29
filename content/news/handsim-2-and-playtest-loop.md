---
title: Playtesting Sonata 2.0, and rebuilding the hand simulator
date: 2026-11-29T15:00
category: Research
summary: First human playtests of Sonata 2.0 v2.1 exposed four gaps that whole-set averages hid, and uncovered major flaws in our old hand simulators. We rebuilt them as HandSim 2.0.
motif: arms
tone: coral
---

Whole-set numbers on our 94 development charts looked strong for Sonata 2.0 v2.1, so we took it off the dashboard and handed real generated charts to players. Both the author and a high-rated maimai player tested multi-difficulty charts and gave detailed notes (journal 61).

## What playtesting caught

- **High difficulties felt too light.** Overall note count on our 94 development charts averaged 0.978 of official, which looked accurate — until we broke it down by level. Level 14 charts ran 14% below official density (ratio 0.860, −0.80 notes/s) and level 14+/15 charts ran 12% below (0.884, −1.05 notes/s).
- **Scatter streams stayed trapped in small clusters.** Fast single-tap streams tended to bounce back and forth across three or four buttons instead of flowing around the full eight-button ring.
- **Too much bar-to-bar copy-paste and symmetry.** Once the decoder wrote a clean, symmetric bar, autoregressive self-conditioning encouraged repeating or mirroring it verbatim across consecutive bars.
- **Awkward hand flow still slipped through.** Zero physically impossible three-hand chords did not guarantee comfortable hand order: players still hit abrupt crossovers, fast single-hand jacks, and awkward slide-exit reversals.

## Why our old hand checkers missed it

Auditing our five older hand-simulation modules turned up three root bugs:

- **A 22.5° ring orientation bug.** Our normalized coordinate helper placed button 1 at 12 o'clock (x = 0) and button 5 at 6 o'clock (x = 0), rotating the entire cabinet by half a button. Real maimai DX splits the midline between buttons 8 and 1 at the top and 4 and 5 at the bottom. Every old simulator had the left-right hemisphere boundary wrong.
- **Missing multi-touch palm merging.** Four of the five old modules treated standard four-sensor inner-ring touch splashes as four separate hands, flooding the worst-spot list with false overflow alarms.
- **Sparseness cheating.** When we randomly deleted 20% of notes from official 13.5+ charts, our old hand-flow metric scored the lazy sparse chart as smoother **91.9%** of the time (and our old first-sight reader **86.5%** of the time).

## HandSim 2.0

We replaced all five older checkers with one unified engine built in real cabinet meters (60 cm outer button ring, 50 cm touch glass, true 1–4 right / 5–8 left symmetry, D1/E1 at 12 o'clock):

- **Unified palm clustering and slide kinematics** with continuous path velocity and exit tangent vectors.
- **Biomechanical optimal solver (Beam Viterbi DP)** with 3D dual-plane forearm crossing, cyclic sweep discounts for adjacent glissandos, single-hand jack limits (<125 ms), slide-exit snapback penalties, fast-stream alternation parity, and a ballistic speed ceiling.
- **550 ms receding-horizon sightread model (MPC)** matching typical high-speed visual lookahead, measuring true first-sight regret when a chart lacks guiding.
- **Density-normalized awkwardness and choreography diagnostics** measuring 8-note scatter arc span, trill-cage ratio, and consecutive bar copy-paste.

Calibrated strictly on 50 training-split official 13.5+ charts and tested on 37 held-out development charts under exact same-NPS corruptions, HandSim 2.0 reached **98.6%** paired accuracy on lane swaps, **93.2%** on slide-exit reversals, **98.6%** on abrupt crossovers, **97.3%** on caged scatter, and **100%** on bar copy-paste — while dropping the 20%-note-deletion cheat rate from **91.9% down to 43.2%** (density-normalized awkwardness) and **51.4%** (IOC score).

## Decode-time test, and an honest trade-off

We tested HandSim 2.0 as a decode-time reranker with high-level density calibration and micro-guards on all 94 development charts without retraining Sonata 2.0 v2.1:

- **What improved:** 0 of 94 charts flagged unplayable (down from 1), onset F1 rose from 0.718 to **0.725** (matching MPR 1.5's 0.726), level 14 note ratio recovered from 0.860 to **0.975**, HandSim 2.0 awkwardness fell **71%** (0.556 to 0.161), 550 ms sightread regret fell **53%** (0.108 to 0.051), fast jacks matched official (3.5 vs 3.2 per 1,000 notes), repetition H.top5 matched official (0.393 vs 0.401), and the patterns style family reached −0.21.
- **What regressed:** unconstrained best-of-6 selection systematically preferred candidates with fewer slides (slide share fell from 12.3% to 9.3%), pushing overall style distance from 0.64 up to 1.47 while leaving high-level physical demand still below official (0.053 vs 0.112 on 14.6+).

## Next

Sonata 2.0 v2.1 is our trained base decoder (52.5M parameters, paired with Aria 2.0's 25.4M for 78.0M trained parameters in MPR 2.0). To get both official-level slides and physical intensity alongside HandSim 2.0 hand flow — without reranker selection bias — our next step is preference post-training (DPO) matched on slide share and demand, followed by a second training seed, formal blind tests, and the sealed 207-song test set.
