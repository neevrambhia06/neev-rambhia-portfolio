"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// False until the first template has mounted after a full page load. Later mounts
// (client-side navigations) fade in; the first one shows the server HTML as is.
let hasHydrated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [animateIn] = useState(() => hasHydrated);

  useEffect(() => {
    hasHydrated = true;
  }, []);

  return (
    <motion.div
      initial={animateIn ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
