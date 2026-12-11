/**
 * Colour rule: every product owns one hue (by its seed order), the same on every page;
 * highlight tiles cycle the hues; a services section tints its Q&A cards with its own hue.
 * Grey `.tile` stays for forms and plain info; apricot `signal` is for small accents only.
 */
export const HUES = ["106 76 245", "212 77 240", "255 122 61", "255 85 119", "37 128 230"];
export const hueOf = (i: number) => HUES[i % HUES.length];

/** Full fill: hue darkened with black, 65% at bottom-left (text) to 30% at top-right. White text >= 4.9:1 on every hue. */
export const fill = (rgb: string) =>
  `linear-gradient(to top right, color-mix(in srgb, rgb(${rgb}) 35%, #000), color-mix(in srgb, rgb(${rgb}) 70%, #000))`;

/** Soft tint over the grey surface (8% to 22% hue), for cards that also carry grey secondary text (AA kept). */
export const tint = (rgb: string) =>
  `linear-gradient(to top right, color-mix(in srgb, rgb(${rgb}) 8%, #2E3035), color-mix(in srgb, rgb(${rgb}) 22%, #2E3035))`;

/** Gradient-filled panel: the spotlight card for non-link content. */
export function Spot({ hue = 0, className = "", children }: { hue?: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative h-full overflow-hidden rounded-spot border border-white/10 bg-surface-1 p-8 sm:p-10 ${className}`} style={{ background: fill(hueOf(hue)) }}>
      <div className="relative">{children}</div>
    </div>
  );
}
