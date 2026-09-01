"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/content/profile";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section 
      id="about" 
      ref={ref}
      className="relative w-full bg-surface py-32 md:py-48 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 relative">
          
          {/* Section Marker */}
          <div className="md:w-1/4 shrink-0">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              className="sticky top-32 flex flex-col gap-4"
            >
              <h2 className="text-label font-mono text-text-muted">
                01 / ABOUT
              </h2>
              {/* Optional structural visual here */}
              <div className="w-12 h-[1px] bg-accent" />
            </motion.div>
          </div>

          {/* Content */}
          <div className="md:w-3/4 flex flex-col gap-12">
            
            <motion.div 
              style={{ y }}
              className="flex flex-col gap-8 text-lg md:text-xl text-text-secondary leading-relaxed font-body"
            >
              <h3 className="text-3xl md:text-4xl font-heading font-medium text-text-primary leading-tight mb-4">
                I engineer intelligent systems and robust software products from first principles.
              </h3>
              
              <p>
                Bridging artificial intelligence with full-stack product engineering. I am currently studying AI/ML at A.P. Shah Institute of Technology, building upon a strict foundation in Computer Engineering.
              </p>
              
              <p>
                My focus remains on architecture before abstraction. Whether training machine learning pipelines, structuring relational databases, or crafting complex interfaces, I prioritize writing code that is lean, scalable, and verifiable. 
              </p>
              
              <p>
                Beyond technical execution, I view software through a product lens—optimizing for performance, system reliability, and measurable user value. Technology must solve real constraints, not introduce new ones.
              </p>
              
            </motion.div>

            {/* Education / Hard Facts block */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              className="mt-8 border-t border-border-strong pt-8 grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              <div>
                <h4 className="text-sm font-mono text-text-primary uppercase tracking-widest mb-6">Current Focus</h4>
                <ul className="flex flex-col gap-4">
                  {profile.education.map((edu, i) => (
                    <li key={i} className="flex flex-col gap-1">
                      <span className="font-heading font-medium text-text-primary">{edu.degree}</span>
                      <span className="text-sm text-text-secondary">{edu.institution}</span>
                      <span className="text-xs font-mono text-text-muted">{edu.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-mono text-text-primary uppercase tracking-widest mb-6">Certifications</h4>
                <ul className="flex flex-col gap-4">
                  {profile.certifications.map((cert, i) => (
                    <li key={i} className="text-text-secondary">
                      {cert}
                    </li>
                  ))}
                  {/* TODO(content): add any other hard technical certifications or specific ML courses */}
                  <li className="text-accent text-sm font-mono mt-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    TODO(content): Verify additional certifications
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
