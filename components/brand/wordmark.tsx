import { EMBLEM_OUTLINE, WORDMARK_VIEWBOX, wordmarkPaths } from "@/components/brand/logo-paths";

type WordmarkProps = {
  /** Adds the Emblem outline used by the logo reveal. */
  withEmblem?: boolean;
};

/** The Nativa wordmark. Decorative: the surrounding link or heading names it. */
export function Wordmark({ withEmblem = false }: WordmarkProps) {
  return (
    <svg className="nv-wordmark" viewBox={WORDMARK_VIEWBOX} aria-hidden="true" focusable="false">
      {withEmblem ? (
        <path className="nv-outline" d={EMBLEM_OUTLINE} pathLength={1000} />
      ) : null}
      {Object.entries(wordmarkPaths).map(([letter, d]) => (
        <path key={letter} className="nv-letter" data-letter={letter} d={d} />
      ))}
    </svg>
  );
}
