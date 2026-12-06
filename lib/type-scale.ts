/**
 * The type scale behind the `text-*` and `tracking-*` utilities: `text-hero`,
 * `text-h2`, `text-button`, `tracking-eyebrow` … Each size sets font-size and
 * line-height (and tracking where defined) from the CSS variables in
 * app/globals.css, which hold the values. tailwind.config.ts maps these
 * objects; lib/utils.ts reads their keys so tailwind-merge knows `text-h2` is
 * a size, not a colour.
 */
type FontSize = [
  size: string,
  options: { lineHeight: string; letterSpacing?: string },
];

export const fontSize: Record<string, FontSize> = {
  hero: [
    "var(--text-hero)",
    {
      lineHeight: "var(--leading-hero)",
      letterSpacing: "var(--tracking-hero)",
    },
  ],
  stat: [
    "var(--text-stat)",
    {
      lineHeight: "var(--leading-stat)",
      letterSpacing: "var(--tracking-stat)",
    },
  ],
  display: [
    "var(--text-display)",
    {
      lineHeight: "var(--leading-display)",
      letterSpacing: "var(--tracking-display)",
    },
  ],
  h1: [
    "var(--text-h1)",
    { lineHeight: "var(--leading-h1)", letterSpacing: "var(--tracking-h1)" },
  ],
  h2: [
    "var(--text-h2)",
    { lineHeight: "var(--leading-h2)", letterSpacing: "var(--tracking-h2)" },
  ],
  h3: [
    "var(--text-h3)",
    { lineHeight: "var(--leading-h3)", letterSpacing: "var(--tracking-h3)" },
  ],
  "body-lg": ["var(--text-body-lg)", { lineHeight: "var(--leading-body-lg)" }],
  body: ["var(--text-body)", { lineHeight: "var(--leading-body)" }],
  caption: ["var(--text-caption)", { lineHeight: "var(--leading-caption)" }],
  label: [
    "var(--text-label)",
    {
      lineHeight: "var(--leading-label)",
      letterSpacing: "var(--tracking-label)",
    },
  ],
  button: ["var(--text-button)", { lineHeight: "var(--leading-button)" }],
};

export const letterSpacing: Record<string, string> = {
  eyebrow: "var(--tracking-eyebrow)",
};
