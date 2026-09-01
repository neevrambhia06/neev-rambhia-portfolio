"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { LogoIcon } from "./Logo";

export function FoundationLine() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Non-blocking GPU-friendly transform for the height of the line
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  // The mark travels down the line
  const translateY = useTransform(scrollYProgress, [0, 1], ["0%", "90vh"]);

  if (prefersReducedMotion) {
    return null; // Fallback: no signature interaction if reduced motion is preferred
  }

  return (
    <div className="fixed left-4 md:left-8 lg:left-12 top-0 bottom-0 w-8 z-50 pointer-events-none hidden sm:block">
      {/* The foundation line that grows down */}
      <motion.div 
        className="absolute left-1/2 top-0 bottom-0 w-px bg-accent/40 origin-top"
        style={{ scaleY }}
      />
      
      {/* The NEEV mark locking onto the line */}
      <motion.div 
        className="absolute left-0 right-0 top-0 flex justify-center -mt-4"
        style={{ y: translateY }}
      >
        <div className="bg-bg p-1 rounded-full shadow-sm shadow-accent/10">
          <LogoIcon className="w-5 h-5" />
        </div>
      </motion.div>
    </div>
  );
}