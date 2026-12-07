import type { Config } from "tailwindcss";

// Every colour reads an OKLCH channel token from src/app/tokens.css, so the palette changes in one place.
const c = (name: string) => `oklch(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // `white` is the cotton stock, so no utility paints a pure absolute.
        white: c("cotton"),
        black: c("ink"),
        ink: { DEFAULT: c("ink"), 800: c("board"), 700: c("ink-2"), 600: c("ink-3") },
        paper: { DEFAULT: c("paper"), 200: c("paper-2"), 300: c("paper-3") },
        accent: { DEFAULT: c("accent"), d: c("accent-2") },
        cotton: c("cotton"),
        desk: c("desk"),
        board: { DEFAULT: c("board"), type: c("board-type"), muted: c("board-muted") },
        muted: c("muted"),
        rule: { DEFAULT: c("rule"), 2: c("rule-2") },
        paid: c("paid"),
        error: c("error"),
        success: c("success"),
      },
      borderRadius: { sheet: "var(--radius-card)", card: "var(--radius-card)", stock: "var(--radius-stock)", input: "var(--radius-input)" },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"],
        mono: ["var(--font-outlier)"],
      },
      fontSize: {
        poster: ["var(--text-poster)", { lineHeight: "0.98" }],
        display: ["var(--text-display)", { lineHeight: "1.02" }],
        "display-s": ["var(--text-display-s)", { lineHeight: "1.04" }],
        section: ["var(--text-section)", { lineHeight: "1.05" }],
        title: ["var(--text-title)", { lineHeight: "1.2" }],
        lead: ["var(--text-lead)", { lineHeight: "1.45" }],
      },
      maxWidth: { container: "var(--container)" },
    },
  },
  plugins: [],
} satisfies Config;
