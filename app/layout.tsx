import "./globals.css";
import { fontBody, fontHeading, fontMono } from "@/lib/fonts";
import { defaultMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { WordsPreloader } from "@/components/ui/WordsPreloader";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { FoundationLine } from "@/components/ui/FoundationLine";

export const metadata = defaultMetadata;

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
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("neev_preloader_run")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.skipPreloader=""}catch(e){}`,
          }}
        />
      </head>
      <body className="font-body max-w-full overflow-x-clip antialiased">
        <a
          href="#main-content"
          className="focus:bg-primary focus-visible:ring-accent sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-md focus:px-4 focus:py-3 focus:text-white focus:outline-none focus-visible:ring-2"
        >
          Skip to content
        </a>
        <MotionProvider>
          <WordsPreloader />
          <Nav />
          <FoundationLine />
          <SmoothScrollProvider>
            {children}
            <Footer />
          </SmoothScrollProvider>
          <CookieConsent />
        </MotionProvider>
      </body>
    </html>
  );
}
