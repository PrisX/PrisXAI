---
title: Sonata 2.0 v2 and v2.1 are trained
date: 2026-11-29T10:30
category: Research
summary: The rebuilt 52.5M decoder is trained. On 94 development charts it matches official style as closely as our best test model, with far fewer unplayable spots.
motif: ring
tone: moss
---

Stage 3 of MPR 2.0 is trained: a new listener, Aria 2.0, and a rebuilt decoder, Sonata 2.0. We trained two versions of the decoder, v2 and v2.1, and measured both on the 94 charts of our development set (journal 60).

## What changed

- **Aria 2.0** hears notes off the beat better: off-beat F1 rose by 0.020.
- **Sonata 2.0** was first trained at 94 million parameters. It overfit, and testing turned up three bugs, including one that taught it to keep writing after the song had ended. The fixed version has 52.5 million parameters.
- **v2.1** changes how training charts are weighted, so clean community charts with many slides are no longer pushed down.

## Results for v2.1

- Style distance to official charts (MMD² × 100): **0.64**, down from 4.31 for MPR 1.5 and level with our 21M test model (0.61). For the first time, all five families we measure (density, hands, note types, slides and patterns) sit within the variation we see between two halves of the official charts.
- Charts with a spot our automatic checker flags as unplayable: **1 of 94** (MPR 1.5: 18; v2: 0).
- Charts that two hands can't play: **0 of 94**.
- DX charts with no Touch notes: **6 of 57**, down from 14 for the test model (official charts: 3).
- Onset F1: 0.718, against 0.726 for MPR 1.5 and 0.714 for the test model.

## What we can't claim yet

The confidence interval on the style result still reaches above 0.80, so we record it as undecided rather than passed. Slides are still a little rarer than in official charts (12.3% of notes against 15.1%). And these are automatic measurements: nobody has played these charts in a blind test yet.

## Next

A new blind test with a high-rated player, a second training seed to check that the result holds, and then the final check on test songs we have kept sealed.
