"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  transform,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { profile } from "@/content/profile";
import { firstChapter } from "@/lib/chapters";
import { scrollToChapter } from "@/components/providers/SmoothScrollProvider";
import { LocalClock } from "@/components/ui/LocalClock";

const { city, country, zoneLabel } = profile.location;

/** "thane, in · 12:37 ist", ticking on the minute. */
export function LocalTime() {
  return (
    <p>
      {city.toLowerCase()}, {country.toLowerCase()} · <LocalClock />{" "}
      {zoneLabel.toLowerCase()}
    </p>
  );
}

const toOpacity = transform([0, 0.9], [0.15, 1]);

/**
 * The giant "neev rambhia" that closes the page. It rises into place as the
 * footer scrolls in, tied to scroll position; under reduced motion it stands
 * still. Scroll-linked rather than a one-shot reveal, so it never stays
 * hidden: at the end of the page it is always fully in place. Decorative:
 * the footer's heading is a visually hidden h2 at its top.
 */
export function FooterWordmark() {
  const reduceMotion = useReducedMotion();
  // Still on the server and the first client render, moving only after
  // mount: the server can't know the motion preference, and React doesn't
  // patch a style mismatch while hydrating, so a server-rendered start pose
  // would stick under reduced motion. The footer is below the fold.
  const [moving, setMoving] = useState(false);
  useEffect(() => setMoving(!reduceMotion), [reduceMotion]);
  const [first, ...rest] = profile.name.toLowerCase().split(" ");
  const lines = (
    <>
      <span className="block">{first}</span>
      <span className="block md:pl-[0.9em]">{rest.join(" ")}</span>
    </>
  );

  return moving ? (
    <RisingWordmark>{lines}</RisingWordmark>
  ) : (
    <div className="overflow-hidden">
      <p aria-hidden="true" className={wordmarkType}>
        {lines}
      </p>
    </div>
  );
}

const wordmarkType =
  "font-heading text-hero text-text pt-[0.08em] pb-[0.04em] font-bold";

/** The moving version: its scroll tracking only exists while it's mounted. */
function RisingWordmark({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);
  // A function, not a range: with a range, Motion 12 hands opacity to a
  // native ViewTimeline animation, which didn't attach in testing and left
  // the wordmark stuck at its first keyframe.
  const opacity = useTransform(scrollYProgress, toOpacity);

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.p
        aria-hidden="true"
        style={{ y, opacity }}
        className={wordmarkType}
      >
        {children}
      </motion.p>
    </div>
  );
}

export function BackToTop({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => scrollToChapter(firstChapter.id)}
      className={className}
    >
      back to top
    </button>
  );
}
