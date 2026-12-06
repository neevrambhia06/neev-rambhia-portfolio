"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";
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
            const mapping: Record<string, { step: string, route: string }> = {
              "hero": { step: "00 — init()", route: "/" },
              "about": { step: "01 — configure()", route: "/about" },
              "projects": { step: "02 — build()", route: "/projects" },
              "experience": { step: "03 — link()", route: "/experience" },
              "hackathon": { step: "04 — test()", route: "/hackathon" },
              "tech-stack": { step: "05 — assemble()", route: "/tech-stack" },
              "github": { step: "06 — commit()", route: "/github" },
              "contact": { step: "07 — deploy()", route: "/contact" }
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
      <div className="fixed left-4 md:left-8 lg:left-12 top-0 bottom-0 w-8 z-40 pointer-events-none hidden sm:block motion-reduce:hidden!">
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
          <div className="bg-bg p-1 rounded-full shadow-sm shadow-accent/10 relative">
            <LogoIcon className="w-5 h-5" />
            
            {/* Staged Section Reveal Label next to the mark */}
            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 font-mono text-[10px] whitespace-nowrap hidden lg:flex flex-col">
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
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 font-mono text-[10px] sm:text-xs text-text-muted flex flex-col items-end gap-1 z-50 pointer-events-none bg-bg/40 backdrop-blur-md p-2 rounded-lg border border-border/50 motion-reduce:hidden">
        <div className="flex items-center gap-2">
          <span className="text-accent">~</span>
          <span>/neev{activeRoute}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>SYS.DEPTH [{scrollDepth.toString().padStart(3, '0')}%]</span>
        </div>
      </div>
    </>
  );
}