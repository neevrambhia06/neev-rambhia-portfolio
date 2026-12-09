/**
 * Shared motion values. CSS uses the same curve as `ease-expo`
 * (--ease-expo in app/globals.css).
 */

/** Expo-out: fast start, long settle. Every entrance on the site uses it. */
export const ease = [0.16, 1, 0.3, 1] as const;

/** Durations in seconds. */
export const duration = {
  /** Hover, focus and other small state changes. */
  fast: 0.2,
  /** UI transitions such as the route fade. */
  base: 0.4,
  /** Scroll reveals and entrances. */
  slow: 0.8,
} as const;

/**
 * The reduced-motion preference, read at call time. For event handlers;
 * components use Framer Motion's useReducedMotion.
 */
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
