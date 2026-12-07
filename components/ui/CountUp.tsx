"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  inView,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ease } from "@/lib/motion";

const format = (n: number) => Math.round(n).toLocaleString("en-US");

/**
 * A number that counts up from 0 the first time it scrolls into view.
 *
 * The real value sits in an sr-only span, so screen readers only ever hear
 * the final number; the counting copy is aria-hidden. The server HTML shows
 * the final number too, so it is right without JS. After hydration only a
 * number that starts below the viewport drops to 0 to count; under
 * prefers-reduced-motion it never does. An invisible copy of the final
 * number holds the width, so nothing beside it moves while it counts.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(value);
  const shown = useTransform(count, format);

  useEffect(() => {
    const el = ref.current;
    if (
      reduceMotion ||
      !el ||
      el.getBoundingClientRect().top <= window.innerHeight
    ) {
      return;
    }
    count.set(0);
    let controls: ReturnType<typeof animate> | undefined;
    // Stops observing after the first entry.
    const stop = inView(
      el,
      () => {
        controls = animate(count, value, { duration: 1.6, ease });
      },
      { margin: "0px 0px -10% 0px" }
    );
    return () => {
      stop();
      controls?.stop();
      // Never leave it short of the real number.
      count.set(value);
    };
  }, [reduceMotion, count, value]);

  return (
    <span ref={ref} className="inline-grid tabular-nums">
      <span className="sr-only">{format(value)}</span>
      <span aria-hidden="true" className="invisible [grid-area:1/1]">
        {format(value)}
      </span>
      <motion.span aria-hidden="true" className="[grid-area:1/1]">
        {shown}
      </motion.span>
    </span>
  );
}
