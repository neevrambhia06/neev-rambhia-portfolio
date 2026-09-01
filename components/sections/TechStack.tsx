"use client";

import { motion } from "framer-motion";
import { Database, Cpu, Wrench, BrainCircuit, Blocks } from "lucide-react";
import { techstack } from "@/content/techstack";

const iconMap: Record<string, React.ElementType> = {
  "Intelligence (AI & ML)": BrainCircuit,
  "Systems (Frontend & Backend)": Blocks,
  "Infrastructure (Databases & Cloud)": Database,
  "Foundation (Programming & Tools)": Wrench,
  "Hardware (IoT)": Cpu,
};

export function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="bg-bg py-32 border-t border-border-strong relative"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-border-strong pb-8">
          <div>
            <h2 id="tech-stack-heading" className="text-h2 font-heading text-text-primary">
              Engineering Stack
            </h2>
            <p className="mt-4 text-text-secondary max-w-xl">
              A structured overview of the technologies I use to build systems from the ground up.
            </p>
          </div>
          <p className="hidden md:block text-label font-mono text-text-muted">
            04 / FOUNDATION
          </p>
        </div>

        <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
          {techstack.map((category, index) => {
            const Icon = iconMap[category.label] || Blocks;

            return (
              <motion.div 
                key={category.label} 
                className="bg-bg-elevated border border-border shadow-card p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center group hover:border-accent transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0 w-full md:w-64 flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="text-label font-mono font-bold tracking-widest uppercase text-text-primary">
                      {category.label.split(' (')[0]}
                    </h3>
                  </div>
                  <p className="text-caption text-text-muted font-mono">
                    {category.label.includes('(') ? `[ ${category.label.split('(')[1].replace(')', '')} ]` : ''}
                  </p>
                </div>
                
                <div className="flex-1 flex flex-wrap gap-3 border-l-0 md:border-l md:border-border-strong md:pl-8">
                  {category.items.map((item) => (
                    <span 
                      key={item} 
                      className="bg-surface px-3 py-1.5 text-sm font-medium text-text-secondary border border-border-strong group-hover:border-border-strong transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
