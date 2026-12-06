import { Outfit, Inter, JetBrains_Mono } from "next/font/google";

// Outfit: the 400–700 the design uses for display and headings. next/font/google
// rejects a range string like "400 700", so the weights are listed; for this
// variable font they all resolve to the same file per subset, not one file per
// weight. Inter and JetBrains Mono load as variable fonts with their full range.
export const fontHeading = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

export const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
