"use client";

import { useEffect, useRef } from "react";
import { MatrixRing, type MatrixOptions } from "@/lib/matrixRing";

const HERO: MatrixOptions = {
  cell: 14,
  cx: 0.5,
  cy: 0.52,
  fit: 0.62,
  field: 0.09,
  stepMs: 210,
  travelMs: 1350,
  note: 2.4,
  lens: true,
  pattern: [
    "1", "", "8", "", "2", "", "7", "",
    "3 6", "", "", "4", "5", "", "1b 8b", "",
    "2", "3", "4", "", "7", "6", "5", "4",
    "3", "2", "1", "8", "4 5", "", "", "",
  ],
};

const PANEL: MatrixOptions = {
  cell: 11,
  cx: 0.5,
  cy: 0.5,
  fit: 0.38,
  field: 0.05,
  stepMs: 240,
  travelMs: 1100,
  note: 1.6,
  lens: false,
  pattern: ["8", "", "1", "", "7 2", "", "3", "", "", "6", "", "4b", "5", "", "", ""],
};

/**
 * The maimai ring drawn in simai characters. Runs only while on screen and the tab is visible;
 * reduced motion gets one still frame. The hero variant lights a lens under the pointer and
 * publishes its scroll exit (0→1) as `--exit` on the hero section.
 */
export function MatrixCanvas({ variant, className, label }: { variant: "hero" | "panel"; className?: string; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const base = variant === "hero" ? HERO : PANEL;
    const small = window.matchMedia("(max-width: 640px)").matches;
    // On phones the shorter side is the width; shrink the hero ring so its rim stays on screen.
    const ring = new MatrixRing(
      canvas,
      small ? { ...base, cell: Math.round(base.cell * 0.8), fit: variant === "hero" ? 0.44 : base.fit } : base,
    );
    const resize = new ResizeObserver(() => ring.resize());
    let cancelled = false;
    // Measure once the mono face is in, so the characters sit in their cells.
    const family = getComputedStyle(canvas).getPropertyValue("--font-mono").trim() || "monospace";
    document.fonts.load(`12px ${family}`).finally(() => {
      if (cancelled) return;
      ring.resize();
      resize.observe(canvas);
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        cancelled = true;
        resize.disconnect();
      };
    }

    let visible = false;
    const sync = () => (visible && !document.hidden ? ring.start() : ring.stop());
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    const host = variant === "hero" ? canvas.closest("section") : null;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ring.setPointer(e.clientX - r.left, e.clientY - r.top);
    };
    const onLeave = () => ring.setPointer(null);
    if (host && fine) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    let exitRaf = 0;
    const onScroll = () => {
      if (exitRaf || !host) return;
      exitRaf = requestAnimationFrame(() => {
        exitRaf = 0;
        const p = Math.min(1, Math.max(0, window.scrollY / (host.offsetHeight * 0.85)));
        host.style.setProperty("--exit", p.toFixed(3));
      });
    };
    if (host) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      ring.stop();
      resize.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      host?.removeEventListener("pointermove", onMove);
      host?.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(exitRaf);
    };
  }, [variant]);

  return <canvas ref={ref} className={className} role="img" aria-label={label} />;
}
