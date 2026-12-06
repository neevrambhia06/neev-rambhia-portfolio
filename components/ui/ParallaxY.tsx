"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

type ParallaxYProps = {
  to?: string;
  className?: string;
  children?: React.ReactNode;
  "aria-hidden"?: React.AriaAttributes["aria-hidden"];
};

// Drifts its children from 0% to `to` while the wrapper scrolls through the viewport.
// The wrapper itself stays put, so the scroll tracking measures a box that never moves.
export function ParallaxY({
  to = "15%",
  className,
  children,
  "aria-hidden": ariaHidden,
}: ParallaxYProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yRaw = useTransform(scrollYProgress, [0, 1], ["0%", to]);
  const y = useReducedMotion() ? "0%" : yRaw;

  return (
    <div ref={ref} className={className} aria-hidden={ariaHidden}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
