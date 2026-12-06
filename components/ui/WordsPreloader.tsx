"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const words = [
  "Engineering",
  "Structure",
  "Intelligence",
  "Architecture",
  "NEEV",
];

// Total duration ~2.5s. 5 words -> ~500ms per word
export function WordsPreloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hasRun = sessionStorage.getItem("neev_preloader_run");
      if (hasRun || prefersReducedMotion) {
        setIsLoading(false);
        return;
      }
    }

    if (index === words.length - 1) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        sessionStorage.setItem("neev_preloader_run", "true");
      }, 600); // Last word stays slightly longer before fading out
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 450); // ~450ms per word

    return () => clearTimeout(timer);
  }, [index, prefersReducedMotion]);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-10vh", filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          data-preloader
          className="bg-bg fixed inset-0 z-[100] flex items-center justify-center"
        >
          <div className="relative flex h-24 w-full items-center justify-center overflow-hidden md:h-32">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={index}
                // Curved path effect achieved by combining y translation, slight x translation, and rotation
                initial={
                  index === 0
                    ? false
                    : {
                        opacity: 0,
                        y: 60,
                        x: -20,
                        rotateZ: -5,
                        filter: "blur(4px)",
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  x: 0,
                  rotateZ: 0,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  y: -60,
                  x: 20,
                  rotateZ: 5,
                  filter: "blur(4px)",
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1], // Custom spring-like bezier for the curve
                }}
                className="absolute flex items-center justify-center"
              >
                <span className="font-heading text-text-primary text-4xl font-bold tracking-tight md:text-7xl">
                  {words[index]}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
