"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./Demo.module.css";

/**
 * Screen recordings of charts written by MPR 2.0, played back in a chart editor and cropped to the
 * ring. The song audio is stripped and the cover art behind the ring darkened away when encoding
 * (see public/demo/). Labels are read off the editor's chart fields in each recording.
 */
const CLIPS = [
  {
    src: "/demo/sonata-2-1.mp4",
    poster: "/demo/sonata-2-1.webp",
    model: "Sonata 2.0 v2.1",
    chart: "Re:Master, level 15",
  },
  {
    src: "/demo/sonata-2-1-handsim.mp4",
    poster: "/demo/sonata-2-1-handsim.webp",
    model: "With HandSim 2.0 reranking",
    chart: "Master, level 14",
  },
];

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Silent, looping clips that play only while on screen, with one pause control for both, as on
 * anthropic.com. Reduced motion starts paused on the poster frames.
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

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    for (const v of videos.current) {
      if (!v) continue;
      if (visible && !paused) v.play().catch(() => setChoice(true));
      else v.pause();
    }
  }, [visible, paused]);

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
            <p className={styles.label}>
              <span>{c.model}</span> <span className={styles.chart}>{c.chart}</span>
            </p>
          </div>
        ))}
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setChoice(!paused)}
          aria-label={paused ? "Play the recordings" : "Pause the recordings"}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {paused ? <path d="M5 3.5v9l7.5-4.5z" /> : <path d="M5 3.5v9M11 3.5v9" />}
          </svg>
        </button>
      </div>
      <figcaption className={`fig ${styles.caption}`}>
        Model output, recorded in a chart editor. The song audio is removed and the cover art darkened.
      </figcaption>
    </figure>
  );
}
