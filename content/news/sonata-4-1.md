---
title: MPR 4.1 · Sonata 4.1 SFT: 4-bar Slide-First, 33-sensor physics, and the RLHF Arena
date: 2026-12-17
category: Release
summary: MPR 4.1 (Aria 4.1 + Sonata 4.1 SFT, 124M) replaces MPR 2.x as the default on PrisX AI Platform alongside Sonata 4.1 Base — reaching 0/16 infeasible charts, 0.290 median HandSim 3.0 awkwardness, and −53% strict slide defects on Eval v2.1, while opening the RLHF Arena for blind 4-bar preference and simai edit collection.
motif: choreo
tone: coral
---

**Sonata 4.1 SFT** is now the default model on [PrisX AI Platform](https://platform.prisx.tech), with **Sonata 4.1 Base** (`sonata-4.1`) selectable alongside it for side-by-side comparison. Earlier MPR 2.5, 2.2, and 2.0 generations have been retired from new chart creation so every new chart benefits from our 4-bar Slide-First decoder, 33-sensor `ArcadeStateV4`, and HandSim 3.0 audit.

Alongside the model upgrade, we are opening the [**RLHF Arena**](https://platform.prisx.tech/rlhf) on Platform: closed-beta players can compare short 4-bar clips blind, fix phrasing directly in `simai` with instant `Web mai Chart X` preview and CPU HandSim 3.0 auditing, and earn tiered credits with no daily cap.

## From 2-bar ChoreoBase v2 to 4-bar Sonata 4.1 (124M)

In MPR 2.5 we proved that planning slides ahead of taps inside a 2-bar window beat chronological decoding on real-cabinet safety. Scaling up to **Sonata 4.1** (**123.95M** parameters paired with **Aria 4.1** acoustics) expanded that representation to full **4-bar (16-beat) Slide-First phrases** with a 4-layer FiLM bar/phrase planner, crop-invariant hypermeter conditioning, and a bug-free **33-sensor `ArcadeStateV4`** that retains every active slide across the 4-bar pass boundary.

Stage-2 SFT (`sonata-4.1-sft`) fine-tunes Sonata 4.1 Base on curated modern DX charts, paired with four hard real-cabinet fixes discovered through veteran playtesting:

- **Strict-prefix stacked slide guard:** blocks overlapping same-star slide branches (`8z4<3 * z4<1`) while preserving legal symmetric fan and mirror splits (`1p1*1q1`, `1-4*1-6`, `1v4*1v6`, verified across 6,157 official SEGA pairs).
- **Slide-start sensor clearance:** prevents Touch and Touch Hold notes from landing on `A1–A8` while a slide star is waiting or launching within 120 ms, preserving legal button launches.
- **Sub-65 ms micro-teleport & consecutive chord guard:** eliminates accidental 32nd-note single-hand jumps and consecutive two-hand chord walls under 55 ms.
- **Zero mid-song `SLIDE_PASS` dead ends:** lookahead lane checks before emitting a second slide star eliminated 9/9 mid-song `failed_physics` aborts across long high-difficulty tracks.

::figure sonata41-architecture

## Eval v2.1: 16-song Modern DX benchmark

Across our **16-song Modern DX Eval v2.1** benchmark suite (MASTER and Re:MASTER, 0/16 aborted), **Sonata 4.1 SFT** reaches **0 / 16** physically infeasible charts, **0 / 16** multi-hand overloads, **0.290** median HandSim 3.0 awkwardness (lower than both Base `0.299` and official human GT `0.403`), **1.197** median worst-4-bar peak awkwardness (**−63%** vs GT `3.214`, **−73%** mean vs pre-fix decoding), and cuts **Strict Slide Auditor** defects by **53%** compared to Base (`5.05` vs `10.78` median per chart).

At the same time, rhythm alignment and geometric expressiveness stay right on target: **0.715** median Onset F1, **1.016×** note density ratio against official reference charts, **36.0%** curved and compound slides, and **0.00%** median sub-40 ms micro-jacks. When both MASTER and Re:MASTER are requested together, Sonata 4.1 enforces joint escalation checks so Re:MASTER meaningfully steps up density and structure.

::figure sonata41-eval-v21

## Honest playtest feedback — and why we built the RLHF Arena

Automatic metrics can prove a chart is physically playable, but veteran players still catch subtle phrasing gaps that no scalar heuristic sees. In playtest review of *Cross†Over* (`MASTER 14.2` & `Re:MASTER`), experienced players confirmed that hand ordering and slide-to-alternating transitions now feel natural, while pointing out specific micro-phrasing issues — such as a 2-tap lead-in skipping an adjacent button (`6 → 5 → [gap 4] → 3★` instead of a clean `5 → 4 → 3★` sweep) and room for stronger climax/outro storytelling.

That feedback maps directly onto how Sonata 4.1 generates charts. Because Sonata 4.1 writes in **4-bar phrases**, collecting human preference and direct `simai` micro-edits on short 6–10 second clips yields **counterfactual Edit-DPO pairs**: identical audio and identical preceding `ArcadeStateV4` context, differing only in the exact human fix.

::figure sonata41-rlhf-loop

## How the RLHF Arena works on Platform

Inside [**RLHF Arena**](https://platform.prisx.tech/rlhf), signed-in closed-beta players review 4-bar blind clips — served instantly from the live pool or generated on demand in ~12 seconds on our warm GPU worker (randomly swapping Version A and Version B so model identities stay hidden until submission):

- **Blind A/B vote (`+$1.00` credits · 1×):** watch at least 3 seconds of both Version A and Version B in the embedded `Web mai Chart X` player, choose which feels better (or mark a tie / both need work), and optionally tag why.
- **Edit from A or B (`+$5.00` credits · 5×):** load either candidate's 4-bar `simai` snippet into the live editor, tweak the phrasing, press `Ctrl+Enter` to preview your edit immediately on the cabinet canvas, and audit it with live CPU HandSim 3.0 + Strict Slide Auditor checks.
- **Write from scratch (`+$10.00` credits · 10×):** author an original 4-bar chart for that audio clip from a clean template.
- **No daily cap:** honest contributors can submit as many unseen clips as they like; hidden calibration pairs verify annotation quality and protect the DPO dataset from random clicking.

The clean inference and 33-sensor physics codebase is prepared under **Apache-2.0**, while Sonata 4.1 weights remain hosted privately on [PrisX AI Platform](https://platform.prisx.tech) during closed beta. Our sealed 207-song test set remains untouched.
