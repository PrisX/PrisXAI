"use client";

import { ReactLenis } from "lenis/react";
import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Inertial page scrolling; off for reduced motion and during server render. While Lenis is still
 * coasting it ignores native scroll events, so a link clicked mid-coast would let it drag the next
 * page back toward the old offset (landing at the bottom). `stopInertiaOnNavigate` halts the coast
 * on any same-site link to another path, and Next's scroll to the top then sticks.
 */
export function SmoothScroll() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );
  if (reduced) return null;
  return <ReactLenis root options={{ lerp: 0.085, anchors: { offset: -72 }, stopInertiaOnNavigate: true }} />;
}
