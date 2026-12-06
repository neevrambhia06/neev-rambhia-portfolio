import { cn } from "@/lib/utils";

type CardProps = {
  className?: string;
  children: React.ReactNode;
};

/**
 * Surface panel with a hairline border and square corners.
 */
export function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        "border-hairline bg-surface border p-6 transition-all",
        className
      )}
    >
      {children}
    </div>
  );
}
