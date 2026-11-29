"use client";

import { useEffect, useRef } from "react";

/**
 * Runs `onFrame` on each animation frame while the element is on screen and the tab is visible.
 * Under reduced motion it calls `still` once instead.
 */
export function useVisibleLoop(ref: React.RefObject<Element | null>, onFrame: (now: number) => void, still: () => void) {
  const frame = useRef(onFrame);
  const stillRef = useRef(still);
  useEffect(() => {
    frame.current = onFrame;
    stillRef.current = still;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stillRef.current();
      return;
    }
    let raf = 0;
    let visible = false;
    const loop = (now: number) => {
      frame.current(now);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref]);
}
