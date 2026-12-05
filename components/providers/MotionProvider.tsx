"use client";

import { MotionConfig } from "framer-motion";

/**
 * Site-wide Framer Motion config. reducedMotion="user" makes every motion
 * component skip transform and layout animations when the OS asks for
 * reduced motion, while keeping opacity fades.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
