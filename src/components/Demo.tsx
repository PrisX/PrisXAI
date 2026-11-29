"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./Demo.module.css";

/**
 * Screen recordings of charts written by MPR 2.0, played back in a chart editor and cropped to the
 * ring (see public/demo/). Model and chart labels are read off the editor's chart fields in each
 * recording; each song is credited to its creators.
 */
const CLIPS = [
  {
    src: "/demo/sonata-2-1.mp4",
    poster: "/demo/sonata-2-1.webp",
    model: "Sonata 2.0 v2.1",
    chart: "Re:Master, level 15",
    song: "Cross†Over (feat. LyuU)",
    artist: "HyuN",
    lang: "en",
    /** Clip radius as a share of the crop; this recording has picture right out to the editor's disc. */
    disc: "46%",
  },
  {
    src: "/demo/sonata-2-1-handsim.mp4",
    poster: "/demo/sonata-2-1-handsim.webp",
    model: "With HandSim 2.0 reranking",
    chart: "Master, level 14",
    song: "わらわを俗世へ連れてって！",
    artist: "ファル公 / FARUCO",
    lang: "ja",
    /** The editor pane cut this disc off at top and bottom, so the clip stops just short of the gap. */
    disc: "44.5%",
  },
];

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Looping clips that play only while on screen, with one pause control for both, as on
 * anthropic.com. They start muted; sound is turned on for one clip at a time, so two songs never
 * play together. Reduced motion starts paused on the poster frames.
 */
export function Demo() {
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  // Paused by default under reduced motion (and on the server) until the reader chooses.
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? reduced;
  const [visible, setVisible] = useState(false);
  /** The clip whose sound is on, if any. */
  const [sound, setSound] = useState<number | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (v) v.muted = i !== sound;
    });
  }, [sound]);

  useEffect(() => {
    for (const v of videos.current) {
      if (!v) continue;
      if (visible && !paused) v.play().catch(() => setChoice(true));
      else v.pause();
    }
  }, [visible, paused]);

  const toggleSound = (i: number) => {
    const on = sound !== i;
    setSound(on ? i : null);
    if (on) setChoice(false);
  };

  return (
    <figure className={styles.demo} data-reveal="up">
      <div ref={root} className={`${styles.stage} graph-paper`}>
        {CLIPS.map((c, i) => (
          <div key={c.src} className={styles.clip}>
            <video
              ref={(v) => {
                videos.current[i] = v;
              }}
              className={styles.video}
              style={{ ["--disc" as string]: c.disc }}
              src={c.src}
              poster={c.poster}
              width={400}
              height={400}
              muted
              loop
              playsInline
              preload="none"
              aria-label={`Recording of a ${c.chart} chart written by MPR 2.0 (${c.model}), playing on the maimai ring.`}
            />
            <div className={styles.meta}>
              <button
                type="button"
                className={styles.sound}
                onClick={() => toggleSound(i)}
                aria-pressed={sound === i}
                aria-label={sound === i ? `Turn sound off for ${c.song}` : `Turn sound on for ${c.song}`}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path className={styles.speaker} d="M2.5 6h2.5l3.5-3v10l-3.5-3h-2.5z" />
                  {sound === i ? <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.8a6 6 0 0 1 0 8.4" /> : <path d="M11 6l3.5 4M14.5 6l-3.5 4" />}
                </svg>
              </button>
              <div className={styles.text}>
                <p className={styles.label}>
                  <span>{c.model}</span> <span className={styles.chart}>{c.chart}</span>
                </p>
                <p className={styles.song} lang={c.lang}>
                  {c.song} <span className={styles.artist}>{c.artist}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setChoice(!paused)}
          aria-label={paused ? "Play the recordings" : "Pause the recordings"}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {paused ? <path className={styles.speaker} d="M5 3.5v9l7.5-4.5z" /> : <path d="M5 3.5v9M11 3.5v9" />}
          </svg>
        </button>
      </div>
      <figcaption className={`fig ${styles.caption}`}>
        Model output, recorded in a chart editor. Songs and cover art belong to their creators. Sound stays off until
        you turn it on.
      </figcaption>
    </figure>
  );
}
