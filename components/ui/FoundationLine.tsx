"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { LogoIcon } from "./Logo";

export function FoundationLine() {
  const { scrollYProgress } = useScroll();

  const [activeStep, setActiveStep] = useState("00 — init()");
  const [activeRoute, setActiveRoute] = useState("/");
  const [scrollDepth, setScrollDepth] = useState(0);

  // Track scroll depth
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollDepth(Math.round(latest * 100));
  });

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    if (sections.length === 0) return;

    // We observe with a negative margin so it triggers when the section is near the middle/top
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const mapping: Record<string, { step: string; route: string }> = {
              hero: { step: "00 — init()", route: "/" },
              about: { step: "01 — configure()", route: "/about" },
              projects: { step: "02 — build()", route: "/projects" },
              experience: { step: "03 — link()", route: "/experience" },
              hackathon: { step: "04 — test()", route: "/hackathon" },
              "tech-stack": { step: "05 — assemble()", route: "/tech-stack" },
              github: { step: "06 — commit()", route: "/github" },
              contact: { step: "07 — deploy()", route: "/contact" },
            };
            if (mapping[id]) {
              setActiveStep(mapping[id].step);
              setActiveRoute(mapping[id].route);
            }
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Non-blocking GPU-friendly transform for the height of the line
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  // The mark travels down the line
  const translateY = useTransform(scrollYProgress, [0, 1], ["0%", "90vh"]);

  return (
    <>
      {/* LEFT: Foundation Line and Staged Section Reveal (Hidden on Mobile) */}
      <div className="pointer-events-none fixed top-0 bottom-0 left-4 z-40 hidden w-8 motion-reduce:hidden! sm:block md:left-8 lg:left-12">
        {/* The foundation line that grows down */}
        <motion.div
          className="bg-accent/40 absolute top-0 bottom-0 left-1/2 w-px origin-top"
          style={{ scaleY }}
        />

        {/* The NEEV mark locking onto the line */}
        <motion.div
          className="absolute top-0 right-0 left-0 -mt-4 flex justify-center"
          style={{ y: translateY }}
        >
          <div className="bg-bg shadow-accent/10 relative rounded-full p-1 shadow-sm">
            <LogoIcon className="h-5 w-5" />

            {/* Staged Section Reveal Label next to the mark */}
            <div className="absolute top-1/2 left-full ml-4 hidden -translate-y-1/2 flex-col font-mono text-[10px] whitespace-nowrap lg:flex">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeStep}
                  initial={{ opacity: 0, y: -4, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: 4, filter: "blur(4px)" }}
                  transition={{ duration: 0.3 }}
                  className="text-text-secondary"
                >
                  <span className="text-accent mr-1">»</span> {activeStep}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM RIGHT: Persistent Live Status Readout */}
      <div className="text-text-muted bg-bg/40 border-border/50 pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col items-end gap-1 rounded-lg border p-2 font-mono text-[10px] backdrop-blur-md motion-reduce:hidden sm:right-6 sm:bottom-6 sm:text-xs">
        <div className="flex items-center gap-2">
          <span className="text-accent">~</span>
          <span>/neev{activeRoute}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-accent h-1.5 w-1.5 animate-pulse rounded-full" />
          <span>SYS.DEPTH [{scrollDepth.toString().padStart(3, "0")}%]</span>
        </div>
      </div>
    </>
  );
}
