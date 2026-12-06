import { cn } from "@/lib/utils";

type BadgeProps = {
  className?: string;
  children: React.ReactNode;
};

/** Small neutral chip for tech tags. Surface tone, secondary text. */
export function Badge({ className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "bg-surface text-text-secondary border-border-strong hover:bg-accent hover:border-accent inline-block cursor-pointer rounded-md border px-2 py-0.5 font-mono text-xs transition-colors duration-200 hover:text-white",
        className
      )}
    >
      {children}
    </span>
  );
}
