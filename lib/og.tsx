import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/metadata";
import { palette } from "@/lib/palette";

/**
 * Shared parts for next/og images: the N mark (favicon, Apple touch icon,
 * social cards) and the social card itself. ImageResponse can't read CSS
 * classes, variables or next/font, so colours come from lib/palette.ts and
 * the fonts are static TTFs in assets/fonts (Satori reads ttf, otf and woff,
 * not woff2, and only one instance of a variable font).
 */

/** The N mark, in Soft White with a Flame Orange diagonal. */
export function LogoMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="4" width="6" height="24" fill={palette.text} />
      <rect x="22" y="4" width="6" height="24" fill={palette.text} />
      <path d="M4 4 L10 4 L28 28 L22 28 Z" fill={palette.accent} />
    </svg>
  );
}

/** Social cards: the size every network crops to. */
export const ogSize = { width: 1200, height: 630 };

/** The site's address as the cards print it: host and path, no scheme. */
export function ogAddress(path = "") {
  return `${new URL(siteConfig.url).host}${path}`;
}

const fontFile = (name: string) =>
  readFile(join(process.cwd(), "assets/fonts", name));

/** ImageResponse options for a social card: its size and the site's fonts. */
export async function ogOptions() {
  const [outfit400, outfit700, mono400] = await Promise.all([
    fontFile("Outfit-Regular.ttf"),
    fontFile("Outfit-Bold.ttf"),
    fontFile("JetBrainsMono-Regular.ttf"),
  ]);
  return {
    ...ogSize,
    fonts: [
      { name: "Outfit", data: outfit400, weight: 400 as const },
      { name: "Outfit", data: outfit700, weight: 700 as const },
      { name: "JetBrains Mono", data: mono400, weight: 400 as const },
    ],
  };
}

/**
 * A social card: Jet Black with a flame glow rising from the bottom right;
 * the N mark and an optional mono label at the top; `children` (the
 * headline) at the foot, and the site's address under it.
 */
export function SocialCard({
  label,
  path,
  children,
}: {
  /** Lowercase mono label beside the mark, e.g. "case study". */
  label?: string;
  /** The page's path, printed after the host. */
  path?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: palette.bg,
        // The flame, rising from below the bottom right corner. Opaque stops
        // that end in Jet Black: Satori draws a gradient's box edge when the
        // stops fade through transparency.
        backgroundImage: `radial-gradient(circle at 88% 120%, ${palette.accent} 0%, ${palette.accentDeep} 24%, ${palette.bg} 56%)`,
        color: palette.text,
        fontFamily: "Outfit",
        padding: "64px 80px 60px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <LogoMark size={64} />
        {label && (
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 26,
              color: palette.textMuted,
            }}
          >
            {label}
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {children}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginTop: 44,
            fontFamily: "JetBrains Mono",
            fontSize: 26,
            color: palette.textMuted,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: palette.accent,
            }}
          />
          {ogAddress(path)}
        </div>
      </div>
    </div>
  );
}
