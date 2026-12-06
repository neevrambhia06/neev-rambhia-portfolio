import { cn } from "@/lib/utils";

type CardProps = {
  className?: string;
  children: React.ReactNode;
};

/**
 * Foundation Card — Sharp, engineered edges. Solid borders, subtle shadows.
 */
export function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        "border-border-strong bg-bg-elevated border p-6 transition-all",
        className
      )}
    >
      {children}
    </div>
  );
}
