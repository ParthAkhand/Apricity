// Spotlight hues (DESIGN.md 1). Text on a spot is pure white.
export const HUES = ["106 76 245", "212 77 240", "255 122 61", "255 85 119"];

/** Full-bleed card fill: hue darkened with black, 65% at bottom-left (text) to 30% at top-right, so white text stays AA (>= 4.5:1) on every hue. */
export const fill = (rgb: string) =>
  `linear-gradient(to top right, color-mix(in srgb, rgb(${rgb}) 35%, #000), color-mix(in srgb, rgb(${rgb}) 70%, #000))`;

/** Gradient-filled panel: the spotlight card for non-link content. */
export function Spot({ hue = 0, className = "", children }: { hue?: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative h-full overflow-hidden rounded-spot border border-white/10 bg-surface-1 p-8 sm:p-10 ${className}`} style={{ background: fill(HUES[hue % HUES.length]) }}>
      <div className="relative">{children}</div>
    </div>
  );
}
