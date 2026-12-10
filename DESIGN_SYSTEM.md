# Design system

Civic navy, survey-paper grey and one marigold accent (the high-vis colour of field crews). Signage-like type, small radii, ruled sections instead of card walls.

## Tokens
Defined in `apps/web/src/app/globals.css` (`:root`) and mapped in `apps/web/tailwind.config.ts`.

| Token | Value | Use |
|---|---|---|
| `--bg-dark` (`ink`) | #0E2033 civic navy | text on light, dark sections |
| `--bg-light-soft` (`paper`) | #F2F4F6 survey paper | page background |
| `--accent` | #F4A51C marigold | buttons, map assets, markers |
| `--accent-ink` (`accent-d`) | #8A5300 | accent text on light (AA) |
| `--radius-card` / `--radius-sheet` | 8px / 12px | cards / large panels |

**Change the accent:** edit `--accent`, `--accent-rgb`, `--accent-ink`, `--accent-ink-rgb`. Hex and RGB-channel pairs must match. A few SVG mockups hard-code `#F4A51C`; grep for it.

## Type
Archivo (variable, set at `font-stretch: 112%`) for headings and buttons; Public Sans for body. Labels (`.eyebrow`) are sentence case with a small marigold square, never uppercase.

## Components
- `.btn .btn-primary | .btn-ghost | .btn-dark`: 6px-radius signage buttons, 1px press.
- `.grid-bg`: survey graticule lines on dark sections.
- `CoverageMap`: hero signature. Ward map whose assets light up in five daily 20% passes (the 20% rule), once on load.
- `ProductCard`: whole card is one link; hover darkens the border.
- `PageHero`, `Spot`, `StoryScroll`, `Reveal`, `CountUp`: unchanged behaviour, retinted by tokens.

## Motion rules
One orchestrated moment per page (the map sweep on home). Transform/opacity/colour only. `prefers-reduced-motion` shows the map already complete and collapses all animation.
