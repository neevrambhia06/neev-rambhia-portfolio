import "./globals.css";
import type { Viewport } from "next";
import { fontBody, fontHeading, fontMono } from "@/lib/fonts";
import { defaultMetadata } from "@/lib/metadata";
import { palette } from "@/lib/palette";
import { cn } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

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
      className={cn(
        fontHeading.variable,
        fontBody.variable,
        fontMono.variable,
        "font-sans"
      )}
    >
      <body className="font-body max-w-full overflow-x-clip antialiased">
        <a
          href="#main-content"
          className="focus:bg-text focus:text-bg sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Nav />
          <SmoothScrollProvider>
            {children}
            <Footer />
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
