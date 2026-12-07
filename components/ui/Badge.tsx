import { cn } from "@/lib/utils";

/** Outlined mono pill, not interactive: tech names on project cards, tags in the journey. */
export const chip =
  "border-hairline text-text-muted rounded-full border px-[0.75em] py-[0.25em] font-mono text-[0.75rem]";

type BadgeProps = {
  className?: string;
  children: React.ReactNode;
};

/** Small neutral chip for tech tags. Surface fill, muted text. */
export function Badge({ className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "bg-surface text-text-muted border-hairline hover:bg-accent hover:border-accent hover:text-bg inline-block cursor-pointer rounded-md border px-2 py-0.5 font-mono text-xs transition-colors duration-200",
        className
      )}
    >
      {children}
    </span>
  );
}
