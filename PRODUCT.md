# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js + TypeScript (user's choice; matches the team's other sites in `../website` and `../docs`).

## Users

- maimai players and the wider rhythm-game community. They arrive to find out who PrisX AI is: what the lab stands for, how it works, and what it has made so far (Maiperatorinator).

Other audiences (ML researchers, science-fair judges, collaborators) were offered and not chosen as primary.

## Product Purpose

The PrisXAI site introduces the lab first and its work second (user's call, 2026-11-29: "it reads like the whole page is about our product; I want to introduce us"). Success means a visitor leaves knowing who PrisX AI is, why it exists, how it works, and what Maiperatorinator does and how far along it honestly is.

## Positioning

PrisX AI is the research lab of PrisX, founded in Taiwan in 2026. It is a small lab; never use the word "frontier". The lab is meant to grow into other fields beyond rhythm games, so lab-level copy (tagline, mission) must not be tied to maimai. Its first work is Maiperatorinator, which stands out because:

- It turns a song's audio into a maimai DX chart (simai `maidata.txt`).
- It is trained only on maimai charts.
- It is judged by play-testers rather than by metrics alone.

## Operating Context

- **Model family (MPR):**
  - MPR Aria (採音) decides when notes happen.
  - MPR Cadence (配置) decides what and where each note is.
  - MPR Sonata does both in a single autoregressive decoder.
- **Release state (updated 2026-11-29, journals 60–61):**
  - MPR 1.5 is the finished, reported version.
  - MPR 2.0 is in post-training alignment. Base models are trained: Aria 2.0 (25.43M parameters) + Sonata 2.0 v2.1 (52.52M parameters) = 77.96M (~78.0M) trained parameters, evaluated on the 94-chart dev set (journal 60 §3.5–3.6: style distance 0.64, 5/5 style families inside official P95, 1/94 VM red, 0/94 infeasible).
  - Early playtesting of Sonata 2.0 v2.1 (author + 16k player) surfaced high-level density under-prediction (14/14+/15 at 0.86–0.88), narrow scatter ranges, bar copy-paste, and hand-flow flaws — plus a 22.5° orientation bug and 91.9% sparseness-cheat flaw in v1 hand checkers. We rebuilt hand simulation as HandSim 2.0 (journal 61: 93–100% paired corruption accuracy on held-out dev, 43.2% sparseness-cheat rate). Decode-time reranking hit 0/94 VM red, 0.725 onset F1, and −71% awkwardness, but showed slide selection bias (12.3% → 9.3%, style distance 1.47). Next: slide- and demand-matched DPO post-training, second seed, formal blind tests, and the sealed confirm/test check. Never present dev-set numbers as test-set results.
- **Generation and play:** a local FastAPI service (`maiperatorinator mpr serve`, port 18777) handles generation, the MajdataView player (`/play`), analysis (`/analyze`) and a pipeline demo (`/demo`). It is reached through an unauthenticated Cloudflare quick tunnel, so there is no stable public URL.
- **Research record:** the work is documented in Traditional Chinese journals (`../Maiperatorinator/docs/journal/`). It is also a science-fair (科展) project, but the site must never mention that (user's instruction).

## Capabilities and Constraints

- Site language: English. Song titles and credits appear in their original language (with `lang` set), e.g. わらわを俗世へ連れてって！.
- Projects: the lab section presents Maiperatorinator only. PrisX (the parent) also builds PrismatiXEngine, a visual-novel engine (PrismatiXNet and PrismatiXStudio belong to the same project), which gets one line on the site as a PrisX project, not a PrisX AI one. Other repos (osu_RL, Strata, Miyoria) are out of scope.
- Weights and code are private for now (private Hugging Face repo). Releasing them later is possible (user's call, 2026-11-29), so copy must never promise they stay private; say "not public for now". Any release would be research-only and must respect upstream licenses: the v0.2 baseline contains MuQ weights (CC BY-NC 4.0). Until a release, the site offers no weight downloads, and never commercial use.
- Songs, charts and audio belong to their makers; PrisX AI holds no rights to them and makes no claim to them. Training charts, audio and audio-derived features are not redistributed, and generated chart files are described, not released, for now. Majdata community data is flagged `ai-train=no`.
- Demo (`#demo`, user's call 2026-11-29): two screen recordings of MPR 2.0 charts in a chart editor, cropped to the ring, in `public/demo/`, cover art as recorded. They carry the song audio, muted by default; sound is turned on per clip, one at a time. Each clip is labelled with the model and chart fields shown in the recording and credits the song: Cross†Over (feat. LyuU) by HyuN; わらわを俗世へ連れてって！ by ファル公 / FARUCO. The Data and audio commitment names the demo as the one exception and promises takedown on request. Credit is not a licence; the user accepted that risk. Every other example stays hand-drawn and marked illustrative.
- Compute: most experiments run on one RTX 4070 SUPER (12 GB). MPR 1.5's final models were trained on a borrowed 8× H100 container (Maiperatorinator-sonata journal 52 §20). Never claim the models are trained on a single consumer GPU.
- Links: GitHub org https://github.com/PrisX (public). The Maiperatorinator repo is private, so there are no journal links.
- Undecided: whether the site links to a live demo (the tunnel URL is not stable).
- News: posts are Markdown files in `content/news/<slug>.md`, with front matter `title`, `date`, `category` and `summary`, plus optional `motif` and `tone`. They appear on `/news`, at `/news/<slug>`, and as the latest three on the home page. Every claim in a post follows the same truth rules as the site.
- Site copy is English only, including model terms: "unplayable", never 無理, and no 採音 or 配置 labels.

## Brand Commitments

- **Names:** PrisX is the brand; PrisX AI is its research lab. Do not use the word "frontier".
- **Tagline:** "Intelligence, refracted." (user's pick).
- **Mission:** "PrisX AI is the research lab of PrisX. We build models for creative work, starting with rhythm games, and hold them to the judgment of the people who play them."
- **People:** "Founded by Owen Liu", who leads the work end to end: research, training, inference and evaluation. Do not state the head count, and do not invent members. Copy uses "we". Do not call Owen a student, and do not mention the science fair.
  - TheArcFox (also known as NCT) joined in November 2026 (user, 2026-11-29): a student at National Taiwan University of Science and Technology, may be described as such. Gave advice before joining; has not done project work yet, so credit no results to them. Avoid gendered pronouns (the user used both); write "TheArcFox".
  - SQL1024 is a member who joined in December 2026 (user, 2026-12-19). Main field: RL (reinforcement learning). A student who has worked on many reinforcement learning projects and hopes to contribute to the team; may be described as such. Do not credit her with shipped project results. Her avatar is `public/people/sql1024.webp`, supplied by the user. Her email address is not published; the team cards list no addresses.
- **Logo:** "Pris" in Hanken Grotesk 600, followed by an X built from a 5×5 grid. The X's cells are solid and the other cells are faint (the user's final pick, after checking its likeness to OKX). The X alone is the favicon.
- Model names stay as English names with decimal versions (MPR Aria, MPR Cadence, MPR Sonata, e.g. "MPR 1.5").
- Visual bar (user's standing preference, 2026-11-28; revised the same day):
  - Dark theme.
  - Anthropic's artistic, editorial style: collage art with engraved line work, graph paper, flat colour blocks and hand-drawn marks.
  - Paired with a tech feel, such as a character matrix.
  - Rich motion: an animated hero, scroll reveals, pinned scroll storytelling and smooth scrolling.
  - The user rejected the plain dark glow-ring AI-lab template as "too general" and preferred the engraved first version.

## Evidence on Hand

- Research journals and blind-test records: `../Maiperatorinator/docs/journal/` (e.g. journal 43, where Cadence 1.0.1 was preferred over 0.9.1 in a blind test).
- Play-test registry: `../Maiperatorinator/docs/journal/playtest-registry.md`. Play-testing is done by the author alone and is recorded qualitatively, with no statistical tests.
- Generated charts: `../Maiperatorinator/state/mpr-jobs/` and `artifacts/playtest/`. These are not publishable as files; see Constraints.
- Logo: the 5×5 grid X wordmark (see Brand Commitments). Logo explorations live in `.impeccable/mocks/logo/`. The PrismatiXEngine logo on `cdn.owen0924.com` belongs to a different product.
- Absent, and must not be invented: user counts, testimonials, community quotes, benchmarks beyond the journals, public availability, pricing.

## Product Principles

- Every number shown comes from a real run or journal entry. Nothing is mocked.
- Players decide. Play-tester judgement outranks metrics, and metrics explain it.
- Be honest about state: MPR 1.5 is done, 2.0 is in progress, and the weak spots (e.g. star/slide choreography) are named.
- Speak to players first. Talk about maimai in terms players use; research detail is available but not the entry point.
