import { cn } from "@/lib/utils";

type EyebrowProps = {
  /** Chapter number, 0–9. */
  index: number;
  /** Chapter name in lowercase, e.g. "selected work". */
  label: string;
  /** Last chapter number, shown after the slash. The home page runs 00–09. */
  total?: number;
  /** Marks the chapter in view with a Flame Orange dot. */
  active?: boolean;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Chapter eyebrow above a chapter's h2: "03 / 09 selected work" in mono.
 * The dot keeps its space when inactive, so eyebrows line up either way.
 * Screen readers hear "Chapter 3 of 9: selected work".
 */
export function Eyebrow({
  index,
  label,
  total = 9,
  active = false,
  className,
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "text-label tracking-eyebrow text-text-muted flex items-center gap-2.5 font-mono",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "ease-expo size-1.5 shrink-0 rounded-full transition-colors duration-200",
          active && "bg-accent"
        )}
      />
      <span>
        <span aria-hidden="true">
          {pad(index)} / {pad(total)}
        </span>
        <span className="sr-only">
          Chapter {index} of {total}:
        </span>{" "}
        {label}
      </span>
    </div>
  );
}
