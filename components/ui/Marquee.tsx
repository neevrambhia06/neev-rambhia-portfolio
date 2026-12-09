import { chip } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

/** A bigger, brighter chip that never wraps. */
const pill = cn(
  chip,
  "text-text px-[1.25em] py-[0.625em] text-[0.875rem] whitespace-nowrap md:text-[1rem]"
);

/**
 * A row of pills sliding sideways in a loop, in CSS. The track holds the
 * real list and aria-hidden copies, so screen readers get the list once.
 * Anything above it can pause it by setting --marquee-play: paused (see
 * MarqueeGroup). Under reduced motion it is the plain list, wrapped and still.
 */
export function Marquee({
  items,
  reverse = false,
}: {
  items: string[];
  /** Slide right instead of left. */
  reverse?: boolean;
}) {
  // The track slides by one list per loop, so the copies after the first must
  // cover the widest screen: about 200rem, at roughly 6.5rem a pill.
  const sets = Math.ceil(32 / items.length) + 1;

  return (
    <div className="marquee-fade overflow-hidden">
      <div
        className={cn(
          "motion-safe:animate-marquee flex w-max motion-reduce:block motion-reduce:w-auto",
          reverse && "[--marquee-direction:reverse]"
        )}
        style={{ "--marquee-sets": sets } as React.CSSProperties}
      >
        {Array.from({ length: sets }, (_, copy) => (
          <ul
            key={copy}
            role="list"
            aria-hidden={copy > 0 || undefined}
            className={cn(
              "flex shrink-0 gap-3 pr-3",
              copy > 0
                ? "motion-reduce:hidden"
                : "motion-reduce:flex-wrap motion-reduce:pr-0"
            )}
          >
            {items.map((item) => (
              <li key={item} className={pill}>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
