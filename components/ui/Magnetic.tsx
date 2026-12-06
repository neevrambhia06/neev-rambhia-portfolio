"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

/** The furthest the content moves toward the pointer, in rem. */
const REACH_REM = 0.5;
const spring = { stiffness: 260, damping: 18, mass: 0.4 };

/**
 * Pulls its content toward a mouse pointer while the pointer is over it, up
 * to 0.5rem at the edges, and springs back when it leaves. Touch, pen and
 * reduced motion get a still element. Renders an inline-flex wrapper, so a
 * full-width child needs the width set on a parent instead.
 */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  // Measured on entry: the element's rect moves with it while it's pulled.
  const bounds = useRef<{ rect: DOMRect; reach: number } | null>(null);

  const release = () => {
    bounds.current = null;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className="inline-flex"
      style={{ x, y }}
      onPointerEnter={(event) => {
        if (reduceMotion || event.pointerType !== "mouse") return;
        const rootSize = parseFloat(
          getComputedStyle(document.documentElement).fontSize
        );
        bounds.current = {
          rect: event.currentTarget.getBoundingClientRect(),
          reach: REACH_REM * rootSize,
        };
      }}
      onPointerMove={(event) => {
        const b = bounds.current;
        if (!b) return;
        // -1 at one edge, 1 at the other, clamped for the spring's overshoot.
        const clamp = (n: number) => Math.max(-1, Math.min(1, n));
        const dx =
          (event.clientX - (b.rect.left + b.rect.width / 2)) /
          (b.rect.width / 2);
        const dy =
          (event.clientY - (b.rect.top + b.rect.height / 2)) /
          (b.rect.height / 2);
        x.set(clamp(dx) * b.reach);
        y.set(clamp(dy) * b.reach);
      }}
      onPointerLeave={release}
    >
      {children}
    </motion.span>
  );
}
