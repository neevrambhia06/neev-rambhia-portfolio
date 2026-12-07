"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * The post's <article>, with a Flame Orange bar along the bottom of the nav
 * that fills as the article is read (under the nav, so the open menu covers
 * it). It moves only as the reader scrolls, so
 * it stays under reduced motion; screen readers skip it.
 */
export function ReadingProgress({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // The function form keeps Motion from handing this to a native
  // ScrollTimeline, which can fail to attach and leave the bar stuck.
  const scaleX = useTransform(scrollYProgress, (progress) => progress);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="bg-accent pointer-events-none fixed inset-x-0 top-(--nav-height) z-30 h-0.5 origin-left"
        style={{ scaleX }}
      />
      <article ref={ref} className={className}>
        {children}
      </article>
    </>
  );
}
