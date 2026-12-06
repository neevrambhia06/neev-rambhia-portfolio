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

const { timeZone, city, country, zoneLabel } = profile.location;

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/**
 * "thane, in · 12:37 ist", ticking on the minute. Client-only: the page is
 * static, so a server-rendered time would be the build's. Shows --:-- until
 * hydration.
 */
export function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let interval: number | undefined;
    const tick = () => setNow(new Date());
    tick();
    // Line up with the minute, then tick every 60 seconds.
    const timeout = window.setTimeout(
      () => {
        tick();
        interval = window.setInterval(tick, 60_000);
      },
      60_000 - (Date.now() % 60_000)
    );
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <p>
      {city.toLowerCase()}, {country.toLowerCase()} ·{" "}
      {now ? (
        <time dateTime={now.toISOString()}>{clock.format(now)}</time>
      ) : (
        "--:--"
      )}{" "}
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
