import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-8", className)}
      aria-label="NEEV Mark"
    >
      {/* Structural horizontal baseline (foundation grid) */}
      <rect x="0" y="28" width="32" height="1" className="fill-border-strong" />
      <rect
        x="0"
        y="15"
        width="32"
        height="1"
        className="fill-border-strong"
        opacity="0.3"
      />
      <rect
        x="0"
        y="4"
        width="32"
        height="1"
        className="fill-border-strong"
        opacity="0.3"
      />

      {/* Left Pillar */}
      <rect x="4" y="4" width="6" height="24" className="fill-primary" />

      {/* Right Pillar */}
      <rect x="22" y="4" width="6" height="24" className="fill-primary" />

      {/* Diagonal Plane - Using the confident accent color */}
      <path d="M4 4 L10 4 L28 28 L22 28 Z" className="fill-accent" />
    </svg>
  );
}

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-auto", className)}
      aria-label="NEEV Wordmark"
    >
      {/* N (Same as icon) */}
      <g transform="translate(0, 0)">
        <rect x="4" y="4" width="6" height="24" className="fill-primary" />
        <rect x="22" y="4" width="6" height="24" className="fill-primary" />
        <path d="M4 4 L10 4 L28 28 L22 28 Z" className="fill-accent" />
      </g>

      {/* E */}
      <g transform="translate(36, 0)">
        <rect x="4" y="4" width="6" height="24" className="fill-primary" />
        <rect x="10" y="4" width="12" height="5" className="fill-primary" />
        <rect x="10" y="13.5" width="9" height="5" className="fill-primary" />
        <rect x="10" y="23" width="12" height="5" className="fill-primary" />
      </g>

      {/* E */}
      <g transform="translate(62, 0)">
        <rect x="4" y="4" width="6" height="24" className="fill-primary" />
        <rect x="10" y="4" width="12" height="5" className="fill-primary" />
        <rect x="10" y="13.5" width="9" height="5" className="fill-primary" />
        <rect x="10" y="23" width="12" height="5" className="fill-primary" />
      </g>

      {/* V */}
      <g transform="translate(88, 0)">
        <path
          d="M4 4 H10.5 L15 20 L19.5 4 H26 L18 28 H12 Z"
          className="fill-primary"
        />
      </g>
    </svg>
  );
}
