"use client";

import { useEffect, useState } from "react";
import {
  type HTMLMotionProps,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

type ScrollDriftProps = HTMLMotionProps<"div"> & {
  /**
   * Pixels moved per pixel scrolled: 0.15 makes content travel at 0.85x the
   * scroll speed; a negative rate moves it up, against the scroll.
   */
  rate: number;
  /** Scroll distance in px after which it stops moving. */
  limit?: number;
  /** Media query the drift applies under, e.g. "(min-width: 64rem)". */
  media?: string;
};

/**
 * Moves its content vertically as the page scrolls (parallax). Renders a
 * plain motion div that starts at rest, so the server markup, no-JS visits
 * and reduced motion all see it in place.
 */
export function ScrollDrift({
  rate,
  limit = Infinity,
  media,
  style,
  ...props
}: ScrollDriftProps) {
  const reduceMotion = useReducedMotion();
  const matches = useMediaQuery(media);
  const { scrollY } = useScroll();
  const y = useTransform(
    scrollY,
    (value) => Math.min(Math.max(value, 0), limit) * rate
  );

  return (
    <motion.div
      {...props}
      // 0 rather than leaving y out, so turning the drift off (a resize below
      // the media query) puts the content back.
      style={{ ...style, y: reduceMotion || !matches ? 0 : y }}
    />
  );
}

/** True when there's no query or it matches; false until mounted. */
function useMediaQuery(query: string | undefined) {
  const [matches, setMatches] = useState(query === undefined);

  useEffect(() => {
    if (query === undefined) return;
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);

  return matches;
}
