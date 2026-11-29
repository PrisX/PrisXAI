/**
 * Splits text into word spans for the `words` reveal; each word carries its index so the CSS can
 * stagger it. `offset` continues the count across several Words in one heading.
 */
export function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      <span className="w" style={{ ["--i" as string]: i + offset }}>
        {word}
      </span>
      {" "}
    </span>
  ));
}
