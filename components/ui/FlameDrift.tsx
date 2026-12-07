"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The contact panel's drifting flame (flame-drift in app/globals.css),
 * paused while off screen. Give it the radius of what it sits under; content
 * that covers it must be positioned and come after it.
 */
export function FlameDrift({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-paused={!onScreen || undefined}
      className={cn(
        "flame-drift pointer-events-none absolute inset-0 data-[paused]:[--flame-play:paused]",
        className
      )}
    />
  );
}
