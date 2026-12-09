import "./globals.css";
import type { Viewport } from "next";
import { fontBody, fontHeading, fontMono } from "@/lib/fonts";
import { visibleChapters } from "@/lib/blog";
import { introScript } from "@/lib/intro";
import { defaultMetadata } from "@/lib/metadata";
import { palette } from "@/lib/palette";
import { cn } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/ui/Cursor";
import { SakuraRainLazy } from "@/components/ui/SakuraRainLazy";

export const metadata = defaultMetadata;

// Dark from the first paint: browser chrome, and the canvas before CSS loads.
export const viewport: Viewport = {
  themeColor: palette.bg,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // The head script sets data-intro before React hydrates.
      suppressHydrationWarning
      className={cn(
        fontHeading.variable,
        fontBody.variable,
        fontMono.variable,
        "font-sans"
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="font-body max-w-full overflow-x-clip antialiased">
        <a
          href="#main-content"
          // not-sr-only resets padding, so the padding is set again under focus:.
          className="bg-text text-bg text-button sr-only z-[70] items-center rounded-full font-medium focus:not-sr-only focus:fixed focus:top-3.5 focus:left-5 focus:inline-flex focus:min-h-11 focus:px-[1.25em] focus:py-[0.75em] md:focus:left-8"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScrollProvider>
            {/* Behind every page; stays mounted as pages change. */}
            <SakuraRainLazy />
            <Nav chapters={visibleChapters()} />
            {children}
            <Footer />
            <Cursor />
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
