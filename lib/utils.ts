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
