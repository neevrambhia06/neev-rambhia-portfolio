"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Mode = "dot" | "ring" | "view";

/** What the ring grows over. `data-cursor="view"` marks project cards. */
const INTERACTIVE =
  'a[href], button:not(:disabled), [role="button"], summary, label[for], [data-cursor]';

const follow = { stiffness: 600, damping: 40, mass: 0.4 };

/**
 * A small Soft White dot that trails a mouse pointer: a 3rem Flame Orange
 * ring over links and buttons; over project cards, a "view ↗" pill beside
 * it, below and right of the pointer so it never covers what's under it. A
 * 1px Jet Black edge keeps each visible on Soft White and Flame Orange
 * surfaces. Decoration only: the system cursor stays, and so does every
 * focus style. Not rendered for touch or pen (no fine pointer) or under
 * reduced motion.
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
  // The pill goes left of or above the pointer when it wouldn't fit right or below.
  const pill = useRef<HTMLSpanElement>(null);
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);

  useEffect(() => {
    let shown = false;
    // The pill's 0.75rem offset from the pointer, and as much again to the edge.
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const room = 1.5 * rem;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      const box = pill.current;
      if (box) {
        setFlipX(event.clientX + room + box.offsetWidth > window.innerWidth);
        setFlipY(event.clientY + room + box.offsetHeight > window.innerHeight);
      }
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
        visible ? "opacity-100" : "opacity-0"
      )}
    >
      <div
        className={cn(
          "ease-expo absolute top-0 left-0 -translate-1/2 rounded-full border transition-[width,height,background-color,border-color] duration-300",
          // Over a card the dot stays, anchoring the pill.
          mode === "ring"
            ? "border-accent size-12 bg-transparent shadow-[0_0_0_1px_var(--bg)]"
            : "bg-text border-bg size-2"
        )}
      />
      <span
        ref={pill}
        className={cn(
          "bg-text text-bg text-label tracking-eyebrow border-bg ease-expo absolute inline-flex h-7 items-center gap-[0.35em] rounded-full border px-[0.85em] font-mono whitespace-nowrap transition-[opacity,scale] duration-200",
          flipX ? "right-3" : "left-3",
          flipY ? "bottom-3" : "top-3",
          flipY
            ? flipX
              ? "origin-bottom-right"
              : "origin-bottom-left"
            : flipX
              ? "origin-top-right"
              : "origin-top-left",
          mode === "view" ? "scale-100 opacity-100" : "scale-90 opacity-0"
        )}
      >
        view
        <ArrowUpRight className="size-3.5" strokeWidth={2} />
      </span>
    </motion.div>
  );
}
