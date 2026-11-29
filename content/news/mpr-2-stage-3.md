---
title: MPR 2.0 enters stage 3
date: 2026-11-28
category: Research
summary: A 21M test model came first on 4 of 5 songs in a blind test. Stage 3 is designed around what it still gets wrong.
motif: curve
tone: sky
---

Before training anything for stage 3 of MPR 2.0, we wrote down the design and the pass criteria it has to meet. This post summarises where things stand (journal 60).

## The blind test

A high-rated player compared three versions on five songs with the labels hidden. A 21M test model from the 2.0 programme came first on 4 of the 5 songs, including all four DX songs. MPR 1.5 came last on two of them.

That test model also brought its style distance to official charts (MMD² × 100) down from 4.31 for MPR 1.5 to 0.61.

A variant that forced a section-by-section plan on top of the same model won none of the five songs. Overriding the model's own phrasing hurt onset accuracy and produced more slides that players can't finish cleanly, so generation without a forced plan is now the default.

## What it still gets wrong

- Onset recall is lower than MPR 1.5's (F1 0.714 against 0.726).
- Too little Touch: 0.034 of DX notes, against 0.111 in official charts.
- Difficulty and pattern style sometimes drift within a song.
- It still runs on the older 21M architecture.

## Stage 3

Stage 3 upgrades the listener (Aria 2.0) and rebuilds the decoder (Sonata 2.0), aimed at the gaps above. Each step has acceptance criteria that were registered before any training started. We'll report the results either way.
