import { cn } from "@/lib/utils";

type ArchitecturalGraphicProps = {
  className?: string;
};

/**
 * ArchitecturalGraphic — Abstract geometric vector representing Foundation -> Product.
 */
export function ArchitecturalGraphic({ className }: ArchitecturalGraphicProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label="Abstract geometric architectural representation of Neev Foundation"
      className={cn("text-border-strong", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background grid lines */}
      <line x1="20" y1="0" x2="20" y2="240" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <line x1="120" y1="0" x2="120" y2="240" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <line x1="220" y1="0" x2="220" y2="240" stroke="currentColor" strokeWidth="1" opacity="0.3" />

      <line x1="0" y1="20" x2="240" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <line x1="0" y1="120" x2="240" y2="120" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <line x1="0" y1="220" x2="240" y2="220" stroke="currentColor" strokeWidth="1" opacity="0.3" />

      {/* Base Foundation (Thick line) */}
      <rect x="20" y="210" width="200" height="10" fill="var(--text-primary)" />
      
      {/* Structural Columns */}
      <rect x="50" y="140" width="16" height="70" fill="var(--border-strong)" />
      <rect x="112" y="100" width="16" height="110" fill="var(--accent)" />
      <rect x="174" y="60" width="16" height="150" fill="var(--text-primary)" />

      {/* Connecting elements */}
      <line x1="50" y1="140" x2="112" y2="100" stroke="var(--text-primary)" strokeWidth="2" />
      <line x1="112" y1="100" x2="174" y2="60" stroke="var(--text-primary)" strokeWidth="2" />

      {/* Accent Nodes */}
      <circle cx="50" cy="140" r="4" fill="var(--bg)" stroke="var(--text-primary)" strokeWidth="2" />
      <circle cx="112" cy="100" r="4" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="174" cy="60" r="4" fill="var(--bg)" stroke="var(--text-primary)" strokeWidth="2" />
    </svg>
  );
}
