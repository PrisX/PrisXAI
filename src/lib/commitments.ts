import type { Motif } from "@/components/Art";

export type Tone = "moss" | "saffron" | "sky" | "coral" | "lilac";

export type Commitment = {
  slug: string;
  title: string;
  /** One line under the title, in the serif voice. */
  summary: string;
  motif: Motif;
  tone: Tone;
  body: string[];
};

/** The lab's standing commitments. Every statement is a practice the project already follows (see PRODUCT.md). */
export const COMMITMENTS: Commitment[] = [
  {
    slug: "mission",
    title: "Our mission",
    summary: "Why PrisX AI exists, and what we hold our work to.",
    motif: "split",
    tone: "saffron",
    body: [
      "PrisX AI is the research lab of PrisX, founded in Taiwan in 2026. We build models for creative work, starting with rhythm games, and hold them to the judgment of the people who play them.",
      "We think the real test of a creative model is whether the people it is made for want what it makes. A chart can score well on every metric we have and still be unpleasant to play, and the reverse happens too. So people decide first, and metrics are there to explain what they felt.",
      "We started with charting for maimai because it is a craft we know well, with a clear audience and a clear standard to measure against: the official charts. Maiperatorinator is our first model. The lab is meant to grow beyond it.",
    ],
  },
  {
    slug: "non-commercial",
    title: "Non-commercial research",
    summary: "Our models are for research, not for sale.",
    motif: "eclipse",
    tone: "coral",
    body: [
      "PrisX AI is non-commercial. We don’t sell models, access to models, or the charts they write.",
      "Model weights and code are not public for now. If we release them, it will be for research, under terms that respect what they build on: part of our early work uses MuQ, whose weights are released under a non-commercial license (CC BY-NC 4.0).",
      "When we share results, we share them as research: the numbers, the method and the limits, written up in our journal.",
    ],
  },
  {
    slug: "data",
    title: "Data and audio",
    summary: "Songs and charts we don’t own, and how we treat them.",
    motif: "wave",
    tone: "sky",
    body: [
      "Songs, charts and audio belong to the people who made them. We hold no rights to them and make no claim to them, including the official and community charts our models learn from.",
      "Because those rights aren’t ours, we don’t redistribute the songs, charts or audio we train on, or features computed from that audio. The charts our models write are tied to someone else’s song, so for now we describe and measure them rather than release the files.",
      "The one exception is the demo on our home page: two short recordings of charts our model wrote, with each song credited to its creators and the sound off until you turn it on. If a rights holder asks us to take one down, we will.",
      "Apart from those recordings, which are labelled as model output, every example on this site, from the notes and the simai to the waveforms, is drawn by hand and marked as illustrative.",
    ],
  },
  {
    slug: "integrity",
    title: "Research integrity",
    summary: "How we keep our numbers honest.",
    motif: "bars",
    tone: "moss",
    body: [
      "Every number on this site comes from a real run, and each one is cited to the journal entry it came from.",
      "Every experiment gets a numbered journal entry: problem, hypothesis, method, data, conclusion, limits. Failed experiments stay in, along with the results that went against us.",
      "Changes are tried on a smaller model before a larger one is trained, against acceptance criteria written before the results come in.",
      "Versions are compared in blind tests, with labels hidden, on the same songs. When the player can’t tell two versions apart, we report that too.",
    ],
  },
];

export function findCommitment(slug: string): Commitment | undefined {
  return COMMITMENTS.find((c) => c.slug === slug);
}
