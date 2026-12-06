"use client";

import { useEffect, useRef, useState } from "react";
import { inView, motion, useReducedMotion } from "framer-motion";
import { reveal } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait once the content is in view, e.g. to stagger a list. */
  delay?: number;
};

/** shown: visible. waiting: hidden until it scrolls in. focused: revealed by focus, no delay. */
type Phase = "shown" | "waiting" | "focused";

/**
 * Fades and lifts its children in the first time they scroll into view.
 *
 * The server HTML is the finished, visible state, so the content shows
 * without JS and never waits on hydration. After hydration, only content
 * that starts below the viewport is hidden, then revealed as it scrolls in;
 * anything already on screen stays as it is. Under prefers-reduced-motion
 * nothing is hidden or moved. Focus inside reveals it at once, skipping any
 * delay, so keyboard users never land on hidden content.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("shown");

  useEffect(() => {
    const el = ref.current;
    // Measured after hydration: only hide what the reader can't see yet.
    if (
      reduceMotion ||
      !el ||
      el.getBoundingClientRect().top <= window.innerHeight
    ) {
      return;
    }
    const show = () => setPhase((p) => (p === "waiting" ? "shown" : p));
    setPhase("waiting");
    // Observes only hidden content, and stops after the first entry.
    const stop = inView(el, show, { margin: "0px 0px -10% 0px" });
    return () => {
      stop();
      // Never leave content hidden with nothing watching to reveal it
      // (reduced motion switched on mid-visit, or unmount).
      show();
    };
  }, [reduceMotion]);

  const hidden = phase === "waiting";

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      className={className}
      variants={reveal}
      custom={phase === "focused" ? 0 : delay}
      initial={false}
      animate={hidden ? "hidden" : "visible"}
      onFocus={hidden ? () => setPhase("focused") : undefined}
    >
      {children}
    </motion.div>
  );
}
