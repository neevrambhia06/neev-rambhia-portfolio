import { cn } from "@/lib/utils";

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
