"use client";

import { useEffect, useState } from "react";
import {
  motion,
  stagger,
  useAnimate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { profile } from "@/content/profile";
import { INTRO_SEEN_KEY } from "@/lib/intro";
import { ease } from "@/lib/motion";

/** In and out, for the counter and the curtain. */
const easeInOut = [0.76, 0, 0.24, 1] as const;

/**
 * Chapter 00: a Jet Black curtain over the server-rendered hero. A counter
 * runs to 100%, the name rises in letter by letter, then the curtain lifts
 * (about 1.45 s). It's decorative (aria-hidden, no pointer events), and any
 * scroll, key or tap finishes it at once.
 */
export function Intro() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [finished, setFinished] = useState(false);
  const count = useMotionValue(0);
  const percent = useTransform(count, (value) => `${Math.round(value)}%`);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") {
      setFinished(true);
      return;
    }
    // The head script ran on another page; this client navigation is to a
    // chapter ("/#work"), so let it land without the curtain.
    if (window.location.hash) {
      root.dataset.intro = "done";
      setFinished(true);
      return;
    }
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Storage blocked: the intro plays on each visit instead.
    }

    let cancelled = false;
    const controls = animate([
      [count, 100, { duration: 0.8, ease: easeInOut }],
      [
        "[data-letter]",
        { y: ["110%", "0%"] },
        { duration: 0.35, ease, delay: stagger(0.025), at: 0.5 },
      ],
      [
        scope.current,
        { clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"] },
        { duration: 0.4, ease: easeInOut, at: 1.05 },
      ],
    ]);
    controls.then(() => {
      // Strict Mode's rehearsal unmount stops the animation; that isn't an end.
      if (cancelled) return;
      root.dataset.intro = "done";
      setFinished(true);
    });

    const skip = () => controls.complete();
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((type) =>
      window.addEventListener(type, skip, { passive: true, once: true })
    );
    return () => {
      cancelled = true;
      controls.stop();
      events.forEach((type) => window.removeEventListener(type, skip));
    };
  }, [animate, count, scope]);

  if (finished) return null;

  return (
    <div
      ref={scope}
      aria-hidden="true"
      className="intro bg-bg pointer-events-none fixed inset-0 z-[60] items-center justify-center px-5 md:px-8"
    >
      <p className="font-heading text-display leading-none font-bold tracking-tight">
        {Array.from(profile.name.toLowerCase()).map((letter, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.1em]">
            <span
              data-letter
              className="inline-block"
              style={{ transform: "translateY(110%)" }}
            >
              {letter === " " ? " " : letter}
            </span>
          </span>
        ))}
      </p>
      <motion.p className="text-label text-text-muted absolute bottom-6 left-5 font-mono tabular-nums md:bottom-8 md:left-8">
        {percent}
      </motion.p>
    </div>
  );
}
