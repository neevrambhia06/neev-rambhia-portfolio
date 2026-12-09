import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { fontSize, letterSpacing } from "./type-scale";

// tailwind-merge only knows Tailwind's default sizes. Without ours it reads
// `text-h2` or `text-label` as a colour and drops it next to
// `text-text-muted`. Custom colours need nothing: any name can be a colour.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: Object.keys(fontSize),
      tracking: Object.keys(letterSpacing),
      ease: ["expo"], // --ease-expo in app/globals.css
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Links that open in a new tab: other sites, and PDFs such as the résumé,
 * so the visitor keeps their place on the site.
 */
export const opensInNewTab = (href: string) =>
  /^https?:\/\//.test(href) || /\.pdf$/i.test(href.split(/[?#]/)[0]);

/**
 * A primary-button click with no modifier key. Links that scroll instead of
 * jumping take over only these; the rest (new tab, new window) stay the
 * browser's.
 */
export const isPlainClick = (event: React.MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;
