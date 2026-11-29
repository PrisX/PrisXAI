import styles from "./Wordmark.module.css";

/**
 * The X of the PrisX wordmark: a 5×5 grid whose diagonals are lit. Cells and gaps are whole CSS
 * pixels, and the grid is drawn at exactly that size with crisp edges, so no column renders
 * thinner than the others at small sizes. Also the favicon (src/app/icon.svg).
 */
export function GridX({ cell, gap, className }: { cell: number; gap: number; className?: string }) {
  const size = cell * 5 + gap * 4;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {Array.from({ length: 25 }, (_, i) => {
        const r = Math.floor(i / 5);
        const c = i % 5;
        const on = r === c || r === 4 - c;
        return (
          <rect
            key={i}
            x={c * (cell + gap)}
            y={r * (cell + gap)}
            width={cell}
            height={cell}
            fill="currentColor"
            opacity={on ? 1 : 0.14}
          />
        );
      })}
    </svg>
  );
}

/**
 * "PrisX" with the grid X, then "AI" for the lab. `compact` folds the letters away so only the X
 * remains, as the header does once the page scrolls. `cell`/`gap` size the X in whole pixels to
 * sit at the text's cap height.
 */
export function Wordmark({
  lab = true,
  compact = false,
  cell = 2,
  gap = 1,
}: {
  lab?: boolean;
  compact?: boolean;
  cell?: number;
  gap?: number;
}) {
  return (
    <span className={styles.wordmark} data-compact={compact || undefined}>
      <span className={styles.fold}>
        <span>Pris</span>
      </span>
      <GridX cell={cell} gap={gap} className={styles.x} />
      <span className="visually-hidden">X</span>
      {lab && (
        <span className={`${styles.fold} ${styles.ai}`}>
          <span>AI</span>
        </span>
      )}
    </span>
  );
}
