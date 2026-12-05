"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion, useIsPresent } from "framer-motion";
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
      document.body.style.overflow = 'hidden';
    } else {
      lenis.start();
      document.body.style.overflow = '';
    }
    return () => {
      if (lenis) lenis.start();
      document.body.style.overflow = '';
    };
  }, [isLocked, lenis]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const prefersReducedMotion = useReducedMotion();

  const yTextRaw = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityTextRaw = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const yText = prefersReducedMotion ? "0%" : yTextRaw;
  const opacityText = prefersReducedMotion ? 1 : opacityTextRaw;

  // nudge: the unlock button's slight scroll down. Other ways in (keyboard, skip link, menu) skip it.
  const unlock = useCallback((nudge: boolean) => {
    setIsLocked(false);
    // Release the lock now rather than in the effect: lenis.start() resets Lenis, which would
    // cancel a scroll the caller (e.g. the nav menu) starts straight after this.
    lenis?.start();
    document.body.style.overflow = '';
    if (!nudge) return;
    // Slight scroll down to indicate unlock
    if (lenis) {
      setTimeout(() => {
        if (prefersReducedMotion) {
          lenis.scrollTo(window.innerHeight * 0.2, { immediate: true });
        } else {
          lenis.scrollTo(window.innerHeight * 0.2, { duration: 1.5, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        }
      }, 100);
    } else {
      window.scrollBy({ top: 150, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  }, [lenis, prefersReducedMotion]);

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
      className="relative w-full h-[150vh] bg-bg overflow-clip"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-4 md:px-12 lg:px-24">
        
        {/* Blueprint Architectural Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Base Structural Grid */}
          <div 
            className="absolute inset-0 opacity-[0.05]"
            style={{ 
              backgroundImage: `
                linear-gradient(to right, var(--border-strong) 1px, transparent 1px), 
                linear-gradient(to bottom, var(--border-strong) 1px, transparent 1px)
              `,
              backgroundSize: '4rem 4rem'
            }}
          />
          
          {/* Secondary Sub-grid (Animated Drift) */}
          <motion.div 
            className="absolute inset-0 opacity-[0.03]"
            animate={prefersReducedMotion ? {} : {
              backgroundPosition: ["0px 0px", "64px 64px"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ 
              backgroundImage: `
                linear-gradient(to right, var(--text-primary) 1px, transparent 1px), 
                linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)
              `,
              backgroundSize: '4rem 4rem'
            }}
          />

          {/* Coordinate System Markers */}
          <div className="absolute top-0 left-0 right-0 h-6 border-b border-border/20 flex items-center justify-between px-8 font-mono text-[9px] tracking-widest text-text-muted opacity-40">
            <span>SYS.X(0)</span>
            <div className="flex-1 mx-8 border-b border-border-strong border-dashed opacity-20" />
            <span>SYS.X(MAX)</span>
          </div>
          
          <div className="absolute top-0 bottom-0 right-0 w-6 border-l border-border/20 flex flex-col items-center justify-between py-12 font-mono text-[9px] tracking-widest text-text-muted opacity-40">
            <span className="rotate-90 whitespace-nowrap">SYS.Y(0)</span>
            <div className="flex-1 my-8 border-l border-border-strong border-dashed opacity-20" />
            <span className="rotate-90 whitespace-nowrap">SYS.Y(MAX)</span>
          </div>

          {/* Asymmetrical Foundation Line-drawings */}
          {/* Beam 1: Diagonal cross-brace in top-right */}
          <div className="absolute top-[10%] right-[10%] w-[40vw] h-px bg-border-strong opacity-[0.08] transform rotate-45 origin-right hidden md:block" />
          
          {/* Beam 2: Vertical structural strut with intersection node */}
          <div className="absolute top-1/4 left-[15%] lg:left-[20%] w-px h-[40vh] bg-border-strong opacity-[0.08] hidden sm:flex items-center justify-center">
            {/* Intersection Nodes */}
            <div className="absolute top-0 w-2 h-2 rounded-full border border-border-strong -translate-y-1/2" />
            <div className="absolute bottom-0 w-3 h-3 rounded-none border border-border-strong translate-y-1/2" />
          </div>

          {/* Fade mask at bottom to cleanly blend into the next section */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/10 pointer-events-none" />
        </div>

        {/* Status Chip */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute top-32 left-4 md:left-12 lg:left-24 z-10"
        >
          <div className="flex items-center gap-2 bg-surface/50 backdrop-blur-md border border-border-strong px-3 py-1.5 rounded-lg shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-[10px] sm:text-xs font-mono font-medium text-text-secondary uppercase tracking-widest">
              Available for new roles
            </span>
          </div>
        </motion.div>

        {/* Massive Typography Reveal */}
        <motion.div 
          className="flex flex-col w-full z-10"
          style={{ y: yText, opacity: opacityText }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="w-full flex items-center justify-center max-w-[90vw] mx-auto md:max-w-none md:justify-start"
          >
            <h1 className="text-[18vw] md:text-[14vw] font-heading font-bold text-text-primary leading-[0.8] tracking-tighter">
              NEEV
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-6 md:mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-[90vw] mx-auto md:max-w-none w-full"
          >
            <h2 className="text-xl md:text-3xl lg:text-4xl font-heading font-medium text-text-primary max-w-2xl leading-tight">
              Building from strong foundations.
            </h2>
            
            <div className="flex flex-col gap-1 text-xs md:text-sm font-mono text-text-secondary uppercase tracking-widest md:text-right">
              <span>AI/ML Engineer</span>
              <span>Full-Stack Developer</span>
              <span>Product Builder</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 flex justify-start w-full max-w-[90vw] mx-auto md:max-w-none"
          >
            <Link 
              href="#contact"
              className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-md font-mono text-sm tracking-widest uppercase transition-colors"
            >
              Contact
            </Link>
          </motion.div>
        </motion.div>

        {/* Tap to Unlock Overlay */}
        <AnimatePresence>
          {isLocked && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="absolute bottom-12 left-0 right-0 flex justify-center z-20"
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
      className="group flex flex-col items-center gap-3 cursor-pointer"
      aria-label="Tap to explore portfolio"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-full border border-border-strong bg-surface/50 backdrop-blur-md shadow-sm group-hover:scale-110 group-hover:border-accent transition-all duration-300">
        <ArrowDown className="w-5 h-5 text-text-primary group-hover:text-accent" />
      </div>
      <span className="font-mono text-xs uppercase tracking-widest text-text-secondary group-hover:text-accent transition-colors">
        Tap to explore
      </span>
    </button>
  );
}
