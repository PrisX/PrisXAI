---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

## Scope

PrisX AI landing page (`src/app/page.tsx`). Mode: Persuade. Code-led: this session has no image generation.

## Audience and job

maimai players and the wider rhythm-game community. They want to learn who PrisX AI is and what Maiperatorinator does, then read the research. Primary action: **Read the research**, an on-page index of English summaries of the journal entries. The repo is private, so there are no outbound journal links.

## Proof on hand

- Paired section evaluation (journal 48 §9, 207 songs).
- Blind tests (HF card; journals 35, 42, 43, 60).
- Arm audit (sonata journal 52 §30.1).
- The pipeline facts in PRODUCT.md.

All simai, notes and art are illustrative and labelled as such.

## History

1. **v1, The Opticks Plate** (engraved prism drawings): the user called it "monotonous, with barely any transitions".
2. **v2, the category standard** (Vercel/xAI): the user said v1's style "was better", and that they want Anthropic's *artistic* style.
3. **The user's pin for v3, in their words:**
   - dark theme;
   - Anthropic's art style (editorial, artistic);
   - paired with a tech feel, "e.g. a matrix".

   They delegated the rest. v3 returns to v1's engraved world, raises it with Anthropic's collage art direction, adds a character-matrix tech layer, and keeps v2's motion system.

## Direction contract

THESIS: A research journal's plates, rendered by a machine. Anthropic-style editorial collage (engraved line art, graph paper, flat colour blocks, hand-drawn scribbles) meets the character matrix, where the maimai ring itself is drawn in simai characters. The page refuses both the glossy glow-ring AI landing page and the static, text-heavy page.

OWN-WORLD:
- **Palette:** warm ink-black ground #0d0d0c, paper-ivory type, hairlines in paper at 10–26% opacity.
- **Collage blocks:** flat, muted moss, saffron, sky, coral and lilac, filling whole panels or strips, never used as accents.
- **Light:** the maimai button hues appear only as light: notes and hits.
- **Tone:** engraving hatch for tone; a graph-paper grid inside the art panels.
- **Type:** Anthropic's lead-plus-continuation headline: the lead sentence in Hanken Grotesk 600 (a stand-in for Styrene), the continuation in Lora, grey (the user picked it against anthropicSerif). UI and body are in Hanken Grotesk; data, code and the matrix in JetBrains Mono.
- **Drawing:** crisp engraving lines with weighted strokes and hatch tone; hand marks are variable-width filled brush strokes. Never a turbulence or jitter filter (the user: "it looks shaky, not hand-drawn").
- **Components:** pill buttons, ink cards with an art panel on top (Anthropic card anatomy), "Fig." captions.

STORY (team-first since 2026-11-29: "introduce us, not just the product"; the visuals from mocks C, E, F and G stay):
1. Hero, mock C: "Intelligence, refracted." with the mission line. Notes are larger heads (2.4 cells) and fade in from scrambled characters over the first 28% of their lane; the panel ring in section 3 does the same.
2. Featured result (`#latest`): "Sonata 2.0 is trained. Blind tests come next." with a moss ring plate, three struck-through-MPR-1.5 figures and the dev-set caveat, linking to the news post and `#compare`.
3. About: who we are, the engraved prism emblem (Fig. 2), and four working principles.
4. Our first model, Maiperatorinator, mock F, followed by how it works (mock E), then the evidence: MPR 2.0 against MPR 1.5 on the 94 dev charts (`#compare`, journal 60 §3.6), blind tests, section following, and model cards (MPR 2.0 first).
5. Read the research, mock G.
6. People: the founder, Owen Liu, then TheArcFox (NCT, joined November 2026), then SQL1024 (member, joined December 2026; main field RL; a student who has worked on many reinforcement learning projects and hopes to contribute to the team), then PrismatiXEngine as the other PrisX project, linked to GitHub; one card anatomy for all four (no head count), four across from 1280px, two across below that and one column at 860px. A "Join us" plate with email and Discord follows.
7. Latest news: three cards from `content/news`, linking to `/news`.
8. Our commitments (after Anthropic's "Learn more" row): four split plates linking to `/commitments/[slug]` pages. Then an Anthropic-style footer: a large wordmark, link columns, and the mission line. No closing banner, no "Fig. N" captions, no SEGA line (user's call).

DEPLOY: static export (`output: "export"`) to `out/`, served by Cloudflare Workers static assets (`wrangler.jsonc`, custom domain prisx.tech). `npm run build` also runs `scripts/flatten-segments.mjs`, which copies the nested segment prefetch files to the flat names the client requests.

META: `src/lib/meta.ts` (`pageMetadata`) gives every page a title, description, canonical URL and Open Graph fields; `metadataBase` is https://prisx.tech. Social cards are rendered at build time by `src/lib/og.tsx` (fonts in `assets/og/`): the site card (hero line plus the character ring) and per-page cards for news posts and commitments (title, serif summary, colour block with the page's plate). `public/_headers` serves the extensionless card files as `image/png`. `sitemap.ts` and `robots.ts` are static.

HEADER: Anthropic's three-column layout, with links on the left, the wordmark centred and "Read the research" on the right. On scroll the wordmark folds over 900 ms to just the grid X, which ends on the exact centre. The grid X is drawn in whole pixels with crisp edges (cell 2 / gap 1 in the nav, 5 / 1 in the footer).

FIRST VIEWPORT (mock C):
- Full-bleed character matrix: the maimai ring drawn in simai characters, with notes in the button hues, a flicker, and a pointer lens on desktop.
- A dark veil behind centred copy:
  - "Intelligence," (sans 600) followed by "refracted." (Lora, grey).
  - The mission line.
  - Pills: "Read the research" (paper) and "About the lab".
- Along the bottom edge: the "Fig. 1" caption, plus "Research lab of PrisX · Taiwan, since 2026".

FORM: The Opticks Plate (v1, roll-assigned), raised by the user's pin (Anthropic collage art, dark, a matrix tech layer); seed:826200c33f413ca6. Signature interaction: the character-matrix ring in the hero and the Models plate, plus the pinned score sheet that a scroll-driven "now" line writes. Motion grammar:
- Lenis smooth scroll.
- Word blur-in on serif headlines.
- Varied reveals, plates that wipe open, growing bars, and a typing session.
- A scroll-linked hero exit (desktop only).
- Matrix characters that flicker and settle.
- Exponential ease-out throughout. Reduced motion turns all of it off.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- Whether to link a live demo.
- Whether the repo will go public.
- The logo: for now, a prism mark drawn as SVG.
