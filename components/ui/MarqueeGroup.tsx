"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Marquee rows under a heading, with the pause button that keyboard and
 * touch users need to stop them (hovering the rows only pauses for a mouse).
 * The button hides under reduced motion, where nothing moves. The rows also
 * stop while off screen (and until first measured: they start below the
 * fold); the button shows only the visitor's own choice.
 */
export function MarqueeGroup({
  title,
  className,
  children,
}: {
  /** Lowercase heading over the rows, e.g. "everyday tools". */
  title: string;
  className?: string;
  /** Marquee rows, from components/ui/Marquee. */
  children: React.ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref);
  const Icon = paused ? Play : Pause;

  return (
    <div
      ref={ref}
      className={cn("data-[paused]:[--marquee-play:paused]", className)}
      data-paused={paused || !onScreen || undefined}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <h3 className="text-label tracking-eyebrow text-text-muted font-mono font-normal">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="text-label text-text-muted hover:text-text ease-expo inline-flex min-h-11 items-center gap-1.5 font-mono transition-colors duration-200 motion-reduce:hidden"
        >
          <Icon aria-hidden="true" className="size-3.5" />
          {paused ? "play" : "pause"}
          <span className="sr-only"> {title}</span>
        </button>
      </div>
      <div className="mt-4 flex flex-col gap-3 hover:[--marquee-play:paused] motion-reduce:mx-auto motion-reduce:max-w-7xl motion-reduce:px-5 md:motion-reduce:px-8">
        {children}
      </div>
    </div>
  );
}
