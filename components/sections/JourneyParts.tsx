"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The reading line, 40% down the viewport: the rail's fill ends here, and the
 * year whose row crosses it is the active one.
 */
const readingLine = 40;

/**
 * The list of years with the rail down its left edge. The rail is a hairline
 * that fills in Flame Orange from the top as the list scrolls past the
 * reading line. Under reduced motion only the hairline shows.
 */
export function JourneyList({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${readingLine}%`, `end ${readingLine}%`],
  });
  // The function form keeps Motion from handing this to a native
  // ScrollTimeline, which can fail to attach and leave the fill stuck.
  const scaleY = useTransform(scrollYProgress, (progress) => progress);

  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="bg-hairline absolute inset-y-0 left-0 w-px"
      >
        {/* Always rendered, so server and client markup match; reduced
            motion leaves it empty rather than removing it. */}
        <motion.div
          className="bg-accent absolute inset-0 origin-top"
          style={{ scaleY: reduceMotion ? 0 : scaleY }}
        />
      </div>
      {/* role="list": Safari drops list semantics under list-style: none. */}
      <ol ref={ref} role="list">
        {children}
      </ol>
    </div>
  );
}

/**
 * One year: the big year on the left (sticky beside its entries from md),
 * its entries on the right. The year turns Flame Orange, and a dot marks it
 * on the rail, while its row crosses the reading line.
 */
export function JourneyYear({
  year,
  children,
}: {
  year: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // The viewport shrunk to the reading line itself (zero height), so only the
  // row crossing it counts: one year at a time, even at a row boundary.
  const active = useInView(ref, {
    margin: `-${readingLine}% 0px -${100 - readingLine}% 0px`,
  });

  return (
    <li
      ref={ref}
      className="grid gap-6 pb-16 pl-8 last:pb-0 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8 md:pb-28 md:pl-14"
    >
      <div className="relative self-start md:sticky md:top-[calc(var(--nav-height)+2rem)]">
        <span
          aria-hidden="true"
          className={cn(
            "bg-accent ease-expo absolute top-1/2 -left-8 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-200 motion-reduce:transition-none md:-left-14",
            active ? "opacity-100" : "opacity-0"
          )}
        />
        <h3
          className={cn(
            "font-heading text-stat md:text-display ease-expo font-bold tabular-nums transition-colors duration-200 motion-reduce:transition-none",
            active ? "text-accent" : "text-text-muted"
          )}
        >
          <time dateTime={String(year)}>{year}</time>
        </h3>
      </div>
      {children}
    </li>
  );
}
