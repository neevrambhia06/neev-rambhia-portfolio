/**
 * Hex mirror of the colour tokens in app/globals.css (:root), for the places
 * CSS variables can't reach: ImageResponse (favicons, OG images), the
 * theme-color meta tag and services that take a colour in a URL. Styling
 * uses the Tailwind tokens, never these. Keep in sync with globals.css.
 */
export const palette = {
  bg: "#0B0B0B",
  surface: "#141414",
  surface2: "#1C1C1C",
  text: "#F2F0EB",
  /** --text-muted (Soft White at 64%) flattened onto --bg. */
  textMuted: "#9F9E9A",
  /** --hairline (Soft White at 10%) flattened onto --bg. */
  hairline: "#222221",
  accent: "#FF5A1F",
  accentDeep: "#8A2A08",
} as const;
