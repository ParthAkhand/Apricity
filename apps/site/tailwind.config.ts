import type { Config } from "tailwindcss";

// Tokens: docs/new-ui/DESIGN.md section 1. Hex values live here only.
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#232428",
        "surface-1": "#2E3035",
        "surface-2": "#3A3C42",
        hairline: "#4A4C53",
        ink: { DEFAULT: "#FFFFFF", muted: "#B4B4B4" },
        signal: "#F5AC45", // apricot from the logo: links, focus, selection, live dots only
        danger: "#FF6B6B",
        violet: "#6A4CF5",
        magenta: "#D44DF0",
        orange: "#FF7A3D",
        coral: "#FF5577",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "20px", spot: "30px" },
      spacing: { 18: "4.5rem" },
      maxWidth: { site: "1240px" },
    },
  },
  plugins: [],
} satisfies Config;
