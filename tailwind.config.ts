import type { Config } from "tailwindcss";
import { fontSize, letterSpacing } from "./lib/type-scale";

/**
 * Tailwind v4 config, loaded by app/globals.css (@config). Every value points
 * at a CSS variable in globals.css, so palette and type changes touch that
 * file only. The colours are also mapped in its @theme block.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: {
          DEFAULT: "var(--surface)",
          2: "var(--surface-2)",
        },
        text: {
          DEFAULT: "var(--text)",
          muted: "var(--text-muted)",
        },
        hairline: "var(--hairline)",
        accent: {
          DEFAULT: "var(--accent)",
          deep: "var(--accent-deep)",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      // text-hero, text-h2, text-button … and tracking-eyebrow: lib/type-scale.ts
      fontSize,
      letterSpacing,
    },
  },
};

export default config;
