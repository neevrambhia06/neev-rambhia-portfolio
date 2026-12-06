"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

type Mode = "dot" | "ring" | "view";

/** What the ring grows over. `data-cursor="view"` marks project cards. */
const INTERACTIVE =
  'a[href], button:not(:disabled), [role="button"], summary, label[for], [data-cursor]';

const follow = { stiffness: 600, damping: 40, mass: 0.4 };

/**
 * A small Soft White dot that trails a mouse pointer: a 3rem ring over links
 * and buttons, a filled "view" disc over project cards. Decoration only: the
 * system cursor stays, and so does every focus style. Not rendered for
 * touch or pen (no fine pointer) or under reduced motion.
 */
export function Cursor() {
  const reduceMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (!finePointer || reduceMotion) return null;
  return <CursorDot />;
}

function CursorDot() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, follow);
  const y = useSpring(pointerY, follow);
  const [mode, setMode] = useState<Mode>("dot");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let shown = false;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      if (!shown) {
        // First sighting: start at the pointer instead of flying in from 0,0.
        x.jump(event.clientX);
        y.jump(event.clientY);
        shown = true;
        setVisible(true);
      }
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      setMode(
        target?.closest('[data-cursor="view"]')
          ? "view"
          : target?.closest(INTERACTIVE)
            ? "ring"
            : "dot"
      );
    };
    const onLeave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [pointerX, pointerY, x, y]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[60] transition-opacity duration-200",
        // Difference keeps the dot and ring visible on Soft White and Jet Black
        // alike; the "view" disc is solid so its label reads.
        mode !== "view" && "mix-blend-difference",
        visible ? "opacity-100" : "opacity-0"
      )}
    >
      <div
        className={cn(
          "ease-expo flex -translate-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300",
          mode === "dot" && "bg-text size-2 border-transparent",
          mode === "ring" && "border-text size-12 bg-transparent",
          mode === "view" && "bg-text size-20 border-transparent"
        )}
      >
        <span
          className={cn(
            "text-bg text-label tracking-eyebrow font-mono transition-opacity duration-200",
            mode === "view" ? "opacity-100" : "opacity-0"
          )}
        >
          view
        </span>
      </div>
    </motion.div>
  );
}
