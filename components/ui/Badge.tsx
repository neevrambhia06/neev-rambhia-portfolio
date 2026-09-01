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
        "bg-surface text-text-secondary border border-border-strong inline-block rounded-md px-2 py-0.5 text-xs font-mono transition-colors duration-200 hover:bg-accent hover:text-white hover:border-accent cursor-pointer",
        className
      )}
    >
      {children}
    </span>
  );
}
