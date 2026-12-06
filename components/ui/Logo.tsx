import { cn } from "@/lib/utils";

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-auto", className)}
      aria-label="NEEV Wordmark"
    >
      {/* N: the same mark as lib/og.tsx draws for the icons */}
      <g transform="translate(0, 0)">
        <rect x="4" y="4" width="6" height="24" />
        <rect x="22" y="4" width="6" height="24" />
        <path d="M4 4 L10 4 L28 28 L22 28 Z" className="fill-accent" />
      </g>

      {/* E */}
      <g transform="translate(36, 0)">
        <rect x="4" y="4" width="6" height="24" />
        <rect x="10" y="4" width="12" height="5" />
        <rect x="10" y="13.5" width="9" height="5" />
        <rect x="10" y="23" width="12" height="5" />
      </g>

      {/* E */}
      <g transform="translate(62, 0)">
        <rect x="4" y="4" width="6" height="24" />
        <rect x="10" y="4" width="12" height="5" />
        <rect x="10" y="13.5" width="9" height="5" />
        <rect x="10" y="23" width="12" height="5" />
      </g>

      {/* V */}
      <g transform="translate(88, 0)">
        <path d="M4 4 H10.5 L15 20 L19.5 4 H26 L18 28 H12 Z" />
      </g>
    </svg>
  );
}
