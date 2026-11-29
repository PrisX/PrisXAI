/** maimai ring geometry: buttons 1–8 run clockwise, button 1 sits just right of 12 o'clock. */

export type Point = { x: number; y: number };

/** Clockwise angle from 12 o'clock to a button, in radians. */
export function buttonAngle(button: number): number {
  return ((22.5 + 45 * (button - 1)) * Math.PI) / 180;
}

export function onRing(center: Point, radius: number, button: number): Point {
  const a = buttonAngle(button);
  return { x: center.x + radius * Math.sin(a), y: center.y - radius * Math.cos(a) };
}

/** One hue per button, used only as light. `--ray-n` in globals.css holds the same values; keep them in step. */
export const BUTTON_HUE: Record<number, string> = {
  1: "#f2a65a",
  2: "#7fd88c",
  3: "#6fd1d6",
  4: "#9b8cf5",
  5: "#e58ad6",
  6: "#6faef5",
  7: "#f2d35a",
  8: "#ef6f5f",
};

export function hueColor(button: number): string {
  return BUTTON_HUE[button];
}

export function round(n: number): number {
  return Math.round(n * 100) / 100;
}
