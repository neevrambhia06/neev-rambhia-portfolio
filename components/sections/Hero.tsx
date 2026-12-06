"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useReducedMotion,
  useIsPresent,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const [isLocked, setIsLocked] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Stop lenis scrolling when locked
  useEffect(() => {
    if (!lenis) return;
    if (isLocked) {
      lenis.stop();
      // Optional: hide scrollbar on body
      document.body.style.overflow = "hidden";
    } else {
      lenis.start();
      document.body.style.overflow = "";
    }
    return () => {
      if (lenis) lenis.start();
      document.body.style.overflow = "";
    };
  }, [isLocked, lenis]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const prefersReducedMotion = useReducedMotion();

  const yTextRaw = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityTextRaw = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const yText = prefersReducedMotion ? "0%" : yTextRaw;
  const opacityText = prefersReducedMotion ? 1 : opacityTextRaw;

  // nudge: the unlock button's slight scroll down. Other ways in (keyboard, skip link, menu) skip it.
  const unlock = useCallback(
    (nudge: boolean) => {
      setIsLocked(false);
      // Release the lock now rather than in the effect: lenis.start() resets Lenis, which would
      // cancel a scroll the caller (e.g. the nav menu) starts straight after this.
      lenis?.start();
      document.body.style.overflow = "";
      if (!nudge) return;
      // Slight scroll down to indicate unlock
      if (lenis) {
        setTimeout(() => {
          if (prefersReducedMotion) {
            lenis.scrollTo(window.innerHeight * 0.2, { immediate: true });
          } else {
            lenis.scrollTo(window.innerHeight * 0.2, {
              duration: 1.5,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            });
          }
        }, 100);
      } else {
        window.scrollBy({
          top: 150,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [lenis, prefersReducedMotion]
  );

  // Release the lock when someone navigates another way: the nav menu ("hero:unlock")
  // or keyboard focus moving outside the hero (Tab, skip link).
  useEffect(() => {
    if (!isLocked) return;
    const handleUnlockEvent = () => unlock(false);
    const handleFocusIn = (e: FocusEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) unlock(false);
    };
    window.addEventListener("hero:unlock", handleUnlockEvent);
    document.addEventListener("focusin", handleFocusIn);
    return () => {
      window.removeEventListener("hero:unlock", handleUnlockEvent);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [isLocked, unlock]);

  // Reduced-motion users never get the lock. isLocked still starts true so server and client markup match.
  useEffect(() => {
    if (prefersReducedMotion) unlock(false);
  }, [prefersReducedMotion, unlock]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="bg-bg relative h-[150vh] w-full overflow-clip"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center px-4 md:px-12 lg:px-24">
        {/* Status Chip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute top-32 left-4 z-10 md:left-12 lg:left-24"
        >
          <div className="border-hairline flex items-center gap-2 rounded-lg border px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="bg-accent absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"></span>
              <span className="bg-accent relative inline-flex h-2 w-2 rounded-full"></span>
            </span>
            <span className="text-text-muted font-mono text-[0.625rem] font-medium tracking-widest uppercase sm:text-xs">
              Available for new roles
            </span>
          </div>
        </motion.div>

        {/* Massive Typography Reveal */}
        <motion.div
          className="z-10 flex w-full flex-col"
          style={{ y: yText, opacity: opacityText }}
        >
          <div className="hero-rise mx-auto flex w-full max-w-[90vw] items-center justify-center md:max-w-none md:justify-start">
            <h1 className="font-heading text-text text-[18vw] leading-[0.8] font-bold tracking-tighter md:text-[14vw]">
              NEEV
            </h1>
          </div>

          <div
            className="hero-rise mx-auto mt-6 flex w-full max-w-[90vw] flex-col justify-between gap-6 md:mt-8 md:max-w-none md:flex-row md:items-end"
            style={{ animationDelay: "0.2s" }}
          >
            <h2 className="font-heading text-text max-w-2xl text-xl leading-tight font-medium md:text-3xl lg:text-4xl">
              Building from strong foundations.
            </h2>

            <div className="text-text-muted flex flex-col gap-1 font-mono text-xs tracking-widest uppercase md:text-right md:text-sm">
              <span>AI/ML Engineer</span>
              <span>Full-Stack Developer</span>
              <span>Product Builder</span>
            </div>
          </div>

          <div
            className="hero-rise mx-auto mt-12 flex w-full max-w-[90vw] justify-start md:max-w-none"
            style={{ animationDelay: "0.35s" }}
          >
            <Link
              href="#contact"
              className="bg-text hover:bg-accent text-bg rounded-md px-8 py-4 font-mono text-sm tracking-widest uppercase transition-colors"
            >
              Contact
            </Link>
          </div>
        </motion.div>

        {/* Tap to Unlock Overlay */}
        <AnimatePresence>
          {isLocked && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="absolute right-0 bottom-12 left-0 z-20 flex justify-center"
            >
              <UnlockButton onUnlock={() => unlock(true)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// Rendered inside AnimatePresence, which keeps showing the old element during the exit fade.
// useIsPresent turns false as soon as the exit starts, so the fading button leaves the tab
// order and the accessibility tree straight away.
function UnlockButton({ onUnlock }: { onUnlock: () => void }) {
  const isPresent = useIsPresent();
  return (
    <button
      onClick={onUnlock}
      inert={!isPresent}
      className="group flex cursor-pointer flex-col items-center gap-3"
      aria-label="Tap to explore portfolio"
    >
      <div className="border-hairline group-hover:border-accent flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110">
        <ArrowDown className="text-text group-hover:text-accent h-5 w-5" />
      </div>
      <span className="text-text-muted group-hover:text-accent font-mono text-xs tracking-widest uppercase transition-colors">
        Tap to explore
      </span>
    </button>
  );
}
