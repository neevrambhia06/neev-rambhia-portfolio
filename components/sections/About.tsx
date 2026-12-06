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
      className="bg-surface relative w-full overflow-hidden py-32 md:py-48"
    >
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <div className="relative flex flex-col gap-16 md:flex-row md:gap-24">
          {/* Section Marker */}
          <div className="shrink-0 md:w-1/4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              className="sticky top-32 flex flex-col gap-4"
            >
              <h2 className="text-label text-text-muted font-mono">
                01 / ABOUT
              </h2>
              {/* Optional structural visual here */}
              <div className="bg-accent h-[1px] w-12" />
            </motion.div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-12 md:w-3/4">
            <motion.div
              style={{ y }}
              className="text-text-secondary font-body flex flex-col gap-8 text-lg leading-relaxed md:text-xl"
            >
              <h3 className="font-heading text-text-primary mb-4 text-3xl leading-tight font-medium md:text-4xl">
                I engineer intelligent systems and robust software products from
                first principles.
              </h3>

              <p>
                Bridging artificial intelligence with full-stack product
                engineering. I am currently studying AI/ML at A.P. Shah
                Institute of Technology, building upon a strict foundation in
                Computer Engineering.
              </p>

              <p>
                My focus remains on architecture before abstraction. Whether
                training machine learning pipelines, structuring relational
                databases, or crafting complex interfaces, I prioritize writing
                code that is lean, scalable, and verifiable.
              </p>

              <p>
                Beyond technical execution, I view software through a product
                lens—optimizing for performance, system reliability, and
                measurable user value. Technology must solve real constraints,
                not introduce new ones.
              </p>
            </motion.div>

            {/* Education / Hard Facts block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              className="border-border-strong mt-8 grid grid-cols-1 gap-12 border-t pt-8 md:grid-cols-2"
            >
              <div>
                <h4 className="text-text-primary mb-6 font-mono text-sm tracking-widest uppercase">
                  Current Focus
                </h4>
                <ul className="flex flex-col gap-4">
                  {profile.education.map((edu, i) => (
                    <li key={i} className="flex flex-col gap-1">
                      <span className="font-heading text-text-primary font-medium">
                        {edu.degree}
                      </span>
                      <span className="text-text-secondary text-sm">
                        {edu.institution}
                      </span>
                      <span className="text-text-muted font-mono text-xs">
                        {edu.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-text-primary mb-6 font-mono text-sm tracking-widest uppercase">
                  Certifications
                </h4>
                <ul className="flex flex-col gap-4">
                  {profile.certifications.map((cert, i) => (
                    <li key={i} className="text-text-secondary">
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
