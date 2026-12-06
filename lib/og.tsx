import { palette } from "@/lib/palette";

/**
 * The N mark for next/og images: the favicon, the Apple touch icon and the
 * social cards. ImageResponse can't read CSS classes or variables, so it
 * fills from lib/palette.ts. components/ui/Logo.tsx draws the same N.
 */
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
