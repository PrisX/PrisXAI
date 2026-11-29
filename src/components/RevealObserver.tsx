"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Reveals every `data-reveal` element once its top passes 88% of the viewport height (CSS in
 * globals.css does the motion). It checks positions on scroll rather than waiting for intersection
 * events, so a jump past an element (End key, dragging the scrollbar, a deep link) still reveals
 * everything above the new position. It lives in the layout, which survives client navigation, so it
 * rescans on every route change: going back to a page renders fresh, unrevealed elements.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = new Set(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])"));
    let raf = 0;

    const check = () => {
      raf = 0;
      const line = window.innerHeight * 0.88;
      for (const el of pending) {
        if (el.getBoundingClientRect().top > line) continue;
        el.dataset.in = "";
        pending.delete(el);
      }
      if (pending.size === 0) stop();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    check();
    return () => {
      cancelAnimationFrame(raf);
      stop();
    };
  }, [pathname]);
  return null;
}
