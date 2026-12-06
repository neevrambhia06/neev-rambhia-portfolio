"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  scale?: number;
};

// Scroll-in entrance that server components can use. Reduced motion is handled by MotionConfig.
export function Reveal({
  delay = 0,
  duration = 0.6,
  x = 0,
  y = 20,
  scale = 1,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration, delay, ease: "easeOut" }}
      {...rest}
    />
  );
}
