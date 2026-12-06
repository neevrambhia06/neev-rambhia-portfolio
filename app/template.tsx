"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { duration, ease } from "@/lib/motion";

// False until the first template has mounted after a full page load. Later mounts
// (client-side navigations) fade in; the first one shows the server HTML as is.
let hasHydrated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [animateIn] = useState(() => hasHydrated);
  // Only consulted when animateIn is true, which never happens during hydration.
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    hasHydrated = true;
  }, []);

  return (
    <motion.div
      initial={animateIn && !reduceMotion ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: duration.base, ease }}
    >
      {children}
    </motion.div>
  );
}
