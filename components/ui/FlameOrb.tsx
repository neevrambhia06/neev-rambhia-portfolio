"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/** The furthest the hot core leans toward the pointer: 8% of the orb's width. */
const LEAN = 0.08;
/** Slow and well damped: the light drifts after the pointer, no bounce. */
const spring = { stiffness: 40, damping: 20, mass: 1 };

/**
 * The hero's flame orb: a halo, a dark body and a hot core (orb-* in
 * app/globals.css), with the site's grain on the body. Decorative, so hidden
 * from assistive tech. The markup is server-rendered and sized by CSS alone,
 * so it shows without JS and never shifts the layout.
 *
 * Motion: the CSS breathing loop, paused while off screen; and, for a mouse,
 * the core leans toward the pointer through a spring (transform only) while
 * the orb is on screen. Touch and reduced motion get the still orb.
 */
export function FlameOrb({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Running until measured, so the server markup breathes too.
  const onScreen = useInView(ref, { initial: true });
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  useEffect(() => {
    const orb = ref.current;
    if (!orb || !onScreen || reduceMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const clamp = (n: number) => Math.max(-1, Math.min(1, n));
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = orb.getBoundingClientRect();
      const reach = rect.width * LEAN;
      // -1 to 1: where the pointer is, from the orb's centre to the
      // viewport's far edge.
      const dx =
        (event.clientX - (rect.left + rect.width / 2)) / (innerWidth / 2);
      const dy =
        (event.clientY - (rect.top + rect.height / 2)) / (innerHeight / 2);
      x.set(clamp(dx) * reach);
      y.set(clamp(dy) * reach);
    };
    const rest = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", rest);
      rest();
    };
  }, [onScreen, reduceMotion, x, y]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-paused={!onScreen || undefined}
      className={cn(
        "pointer-events-none relative aspect-square data-[paused]:[--orb-play:paused]",
        className
      )}
    >
      <div className="orb-halo absolute -inset-[20%] blur-3xl" />
      <div className="orb-body grain absolute inset-0 overflow-hidden rounded-full">
        <motion.div
          className="orb-core absolute top-[12%] left-[22%] size-[56%] rounded-full"
          style={{ x, y }}
        />
      </div>
    </div>
  );
}
