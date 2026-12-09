/**
 * Shared class strings for the small mono pieces that recur across the
 * site: labels, chips and label links. Components add colour and spacing;
 * `cn` merges any override.
 */

/** Mono at label size: dates, tags, "./next:". Add a colour. */
export const monoLabel = "text-label font-mono";

/**
 * A muted mono label in eyebrow tracking: footer column heads, form labels,
 * group titles. On a heading add `font-normal` (h2–h4 are bold).
 */
export const eyebrowLabel =
  "text-label tracking-eyebrow text-text-muted font-mono";

/** Outlined mono pill, not interactive: tech names on project cards, tags in the journey. */
export const chip =
  "border-hairline text-text-muted rounded-full border px-[0.75em] py-[0.25em] font-mono text-[0.75rem]";

/**
 * A link stretched over its positioned card or row (an ::after layer), with
 * the focus ring drawn on that layer. Add `after:rounded-*` to match the card.
 */
export const stretchedLink =
  "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-accent";

const labelLinkTones = {
  /** Soft White, Flame Orange on hover: links that lead somewhere ("case study"). */
  strong: "text-text hover:text-accent",
  /** Muted, Soft White on hover: links and controls beside the main one. */
  quiet: "text-text-muted hover:text-text",
};

export type LabelLinkTone = keyof typeof labelLinkTones;

/**
 * A mono label link or button with an icon beside its text, at least 44px
 * tall: "case study →", "← all projects", "pause". ArrowLink uses it.
 */
export const labelLink = (tone: LabelLinkTone = "strong") =>
  `${monoLabel} ${labelLinkTones[tone]} ease-expo inline-flex min-h-11 items-center gap-1.5 transition-colors duration-200`;
