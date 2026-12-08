// Spotlight hues (DESIGN.md 1). Text on a spot is pure white; the glow peaks at 60% in a corner with no text under it at full strength.
export const HUES = ["106 76 245", "212 77 240", "255 122 61", "255 85 119"];

/** Charcoal panel with one corner glow: the gradient spotlight card for non-link content. */
export function Spot({ hue = 0, className = "", children }: { hue?: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative h-full overflow-hidden rounded-spot border border-hairline bg-surface-1 p-8 sm:p-10 ${className}`}>
      <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(70% 80% at 100% 0%, rgb(${HUES[hue % HUES.length]} / 0.6), transparent 70%)` }} />
      <div className="relative">{children}</div>
    </div>
  );
}
