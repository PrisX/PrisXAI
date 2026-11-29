---
name: PrisX AI
description: A small research lab's dark editorial page for Maiperatorinator, the model that charts maimai DX songs.
colors:
  ink: "#0d0d0c"
  ink-raised: "#161614"
  ink-raised-2: "#1e1d1a"
  paper: "#ece7dc"
  paper-dim: "#a8a296"
  paper-faint: "#8f897d"
  line: "rgb(236 231 220 / 0.1)"
  line-2: "rgb(236 231 220 / 0.16)"
  line-3: "rgb(236 231 220 / 0.26)"
  moss: "#6f9a6a"
  saffron: "#e3b54a"
  sky: "#7fa7c9"
  coral: "#d9785f"
  lilac: "#a99bd6"
  ray-1: "#f2a65a"
  ray-2: "#7fd88c"
  ray-3: "#6fd1d6"
  ray-4: "#9b8cf5"
  ray-5: "#e58ad6"
  ray-6: "#6faef5"
  ray-7: "#f2d35a"
  ray-8: "#ef6f5f"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3rem, 1.2rem + 6vw, 5.75rem)"
    fontWeight: 600
    letterSpacing: "-0.035em"
  display-rest:
    fontFamily: "Lora, Georgia, serif"
    fontWeight: 400
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.4rem + 2.6vw, 3.4rem)"
    fontWeight: 600
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 1.15rem + 0.9vw, 1.75rem)"
    fontWeight: 600
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
  caption:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    lineHeight: 1.5
  caption-fig:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "0.95rem"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "11.5px"
    lineHeight: 1.75
rounded:
  pill: "999px"
  card: "14px"
  inset: "10px"
  small: "6px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  page-max: "1280px"
  nav-h: "64px"
  section-top: "clamp(104px, 15vh, 176px)"
  card-pad: "28px"
  grid-gap: "16px"
components:
  button-primary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "38px"
  button-primary-hover:
    backgroundColor: "#fffaf0"
  button-primary-lg:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-ghost:
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "38px"
  card:
    backgroundColor: "{colors.ink-raised}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  terminal:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-dim}"
    typography: "{typography.mono}"
    rounded: "{rounded.inset}"
    padding: "16px 18px 18px"
  nav-link:
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
---

# Design System: PrisX AI

## Overview

**Creative North Star: "The Lab's Printed Notebook, Lit From Inside"**

PrisX AI reads like an editorial research publication set on warm black ink: a bold sans lead sentence running into a grey serif continuation, flat paper-coloured collage blocks, and crisp engraved figures on graph-paper plates with "Fig." captions. Under that editorial layer runs a technical one: a character-matrix maimai ring in the hero, a terminal, and a scroll-driven score sheet. The two layers never blend; the collage is matte and printed, the matrix is the only thing that emits light.

The direction is pinned by the user: dark; Anthropic-style editorial collage plus a matrix tech layer; fonts approximating Anthropic's proprietary faces. Density is calm: wide sections, generous vertical rhythm, one idea per block. Drawings are crisp vector engravings and brush strokes, never noisy or jittered.

**Key Characteristics:**
- Warm near-black ink and warm off-white paper, never pure #000 or #fff.
- Two-voice headlines: sans lead, serif continuation in dim paper.
- Collage blocks (moss, saffron, sky, coral, lilac) as whole panels and strips.
- maimai button hues exist only as light inside the matrix and score.
- Engraved art with hatch patterns and variable-width brush strokes on graph paper.
- Reveal motion with a single long ease-out; plates wipe open from the bottom edge.

## Colors

A warm ink-and-paper neutral base with five matte collage hues and eight luminous game hues kept strictly apart.

### Primary
- **Paper** (paper): primary text, the light pill button, and the ink colour of figures drawn on collage blocks' reverse. Also the source of every line colour.

### Secondary
- **Collage blocks**: **Moss** (moss), **Saffron** (saffron), **Sky** (sky), **Coral** (coral), **Lilac** (lilac). Used as whole flat panels, strips and art-plate grounds (the Pipeline coral block, Research collage tiles, Models art panels). Saffron additionally carries focus outlines, text selection, the score sheet's density-plan line, the close underline brush mark and Evidence bars.

### Tertiary
- **maimai rays** (ray-1 through ray-8): the eight button hues of the maimai ring, mirrored in `src/lib/ring.ts`. They appear only as emitted light: notes, hits and bursts in the matrix canvas and score sheet.

### Neutral
- **Ink** (ink): page background, theme colour, text on paper and collage.
- **Raised Ink** (ink-raised): cards and graph-paper plate ground.
- **Raised Ink 2** (ink-raised-2): deeper insets within raised surfaces.
- **Dim Paper** (paper-dim): headline serif continuation, ledes, terminal text.
- **Faint Paper** (paper-faint): captions, footer legal, metadata.
- **Lines** (line, line-2, line-3): paper at 10%, 16%, 26% for hairlines, card borders, and ghost-button strokes respectively. Scrollbar thumb is #34322d.

### Named Rules
**The Matte Block Rule.** Collage hues are whole surfaces, never accents on text, icons or borders (saffron's focus, selection, density-plan line, close underline and Evidence bars are the sole exception).

**The Light-Only Rule.** Ray hues never fill a panel or colour type; they exist only as light in the matrix and score.

**The Warm Ink Rule.** No pure black or white anywhere; every neutral is drawn from ink or paper.

## Typography

**Display Font:** Hanken Grotesk (with system-ui)
**Serif Font:** Lora (with Georgia). The user picked it from a side-by-side test against Anthropic's anthropicSerif.
**Label/Mono Font:** JetBrains Mono (with ui-monospace)

**Character:** A firm humanist grotesque leads, and a sturdy, low-contrast serif finishes the thought, approximating Anthropic's proprietary pairing. Mono belongs only to the technical layer. These faces are the user's pinned choice and outrank any generic banned-font list.

### Logo
The wordmark is "Pris" in Hanken Grotesk 600 (-0.035em), followed by an X drawn as a 5×5 grid. The X's two diagonals are solid paper and the other cells sit at 14% (`GridX` in `src/components/Wordmark.tsx`). "AI" follows in regular weight, dim paper. The grid X alone is the favicon (`src/app/icon.svg`). Brand: PrisX; research lab: PrisX AI.

### Hierarchy
- **Display** (600, clamp 3rem→5.75rem): hero title and closing title, always as a lead/rest pair.
- **Headline** (600, clamp 2.2rem→3.4rem): section heads, set in a 7fr/5fr grid beside a lede.
- **Title** (600, clamp 1.4rem→1.75rem): card names, split-plate heads.
- **Body** (400, 1rem, 1.6): running text; ledes at 1.0625–1.1875rem in dim paper.
- **Caption** (0.875rem, 1.5, faint paper): figure captions, opened by a serif italic "Fig. N" in full paper.
- **Mono** (11.5px, 1.75): terminal and code only.

### Named Rules
**The Two-Voice Headline Rule.** Major headings are one bold sans lead sentence followed by a regular Lora continuation in dim paper.

**The No-Eyebrow Rule.** No kicker or eyebrow labels above headings; the headline pair carries the hierarchy alone.

## Layout

Content sits in a 1280px column with a fluid gutter (clamp 20–48px) under a 64px translucent sticky nav. Sections open with clamp(104px, 15vh, 176px) top padding. Section heads use a 7fr/5fr grid; split plates a 4fr/8fr text/art grid; Models a two-column card grid with 16px gaps. The hero is a full-viewport matrix canvas with a radial ink veil holding centred copy. How It Works pins a score sheet while a now-line advances with scroll. Breakpoints at 1080px, 860px (grids collapse to one column, veil widens) and 520px (smaller pills). The hero-metric "numbers band" was cut in the finish review and stays out.

## Elevation & Depth

Flat by default: depth comes from tonal steps (ink → raised ink → raised ink 2) and hairlines, plus collage layering where a terminal or plate overlaps a block. The one shadow is the overlapping terminal.

### Shadow Vocabulary
- **Overlap lift** (`box-shadow: 0 24px 48px -12px rgb(0 0 0 / 0.6)`): the terminal laid over the Pipeline plate, nothing else.

### Named Rules
**The Print, Not Glow Rule.** Editorial surfaces never glow; luminance belongs to the matrix layer alone.

## Shapes

Soft rectangles (14px) for cards, plates and tiles; 10px for inset terminals and minor frames; 6–7px for bars and small chips; full pills (999px) for buttons and nav links; circles for markers. Art plates clip-reveal from the bottom edge like a print being lifted. Figures are engraved: two hatch patterns (open 38° diagonal, denser −52° cross for shadow) and variable-width brush strokes that press in, hold, and lift to a thin tail.

## Components

### Buttons
- **Shape:** full pill (999px), 38px tall, 48px for the large variant.
- **Primary:** paper fill, ink text, 500 weight, 0.9375rem; hover lightens to #fffaf0.
- **Ghost:** paper text, 1px line-3 stroke; hover fills paper at 8% and strokes at 40%.
- **States:** trailing arrow icon slides 3px on hover; press scales to 0.98; 220ms long ease-out. Focus is a 2px saffron outline, 3px offset.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** raised ink with a 1px line border, 28px padding.
- **Art panel:** Model cards bleed a 220px collage art panel to the card edges, with figures drawn in ink.

### Navigation
- Sticky 64px bar on ink at 78% with blur; links are 0.9375rem pills (6px 12px) that gain paper at 6% on hover; a pill CTA sits right.

### Graph-Paper Plate
Raised-ink plate with a 14px minor grid (paper 5%) under a 70px major grid (paper 11%), hosting engraved figures with "Fig." captions.

### Matrix Ring
Hero canvas: a field of monospace characters forming the maimai ring; notes travel to the eight buttons in ray hues, breaks burst, and a pointer lens brightens characters under it.

### Terminal
Ink inset, line-2 border, 10px corners, mono 11.5px in dim paper, overlapping the coral Pipeline block with the overlap lift.

### Score Sheet
Pinned chart sheet in How It Works; a paper-ink now-line advances with scroll, writing each stage's layer as it passes, with notes in ray hues.

## Do's and Don'ts

### Do:
- **Do** set every major heading as a sans lead plus a dim serif continuation.
- **Do** use collage hues as whole flat panels and strips.
- **Do** keep ray hues as light inside the matrix and score.
- **Do** draw figures crisply with hatch patterns and variable-width brush strokes on graph paper, captioned "Fig. N".
- **Do** use the single ease-out cubic-bezier(0.16, 1, 0.3, 1) for reveals and state changes, and honour reduced motion.

### Don't:
- **Don't** use turbulence, displacement or jitter filters on drawings.
- **Don't** add eyebrow or kicker labels.
- **Don't** add a hero-metric numbers band.
- **Don't** use pure #000 or #fff, glow rings, or glowing editorial surfaces.
- **Don't** colour text, icons or borders with collage hues (saffron focus/selection excepted).
