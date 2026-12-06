"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem("neev-cookie-consent");
    if (!hasConsented) {
      // Small delay so it does not compete with the preloader
      const timer = setTimeout(() => setIsVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("neev-cookie-consent", "true");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="bg-bg-elevated border-border-strong shadow-card-hover fixed right-6 bottom-6 left-6 z-50 rounded-lg border p-6 md:right-6 md:left-auto md:max-w-sm"
        >
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="font-heading text-text-primary mb-2 font-bold">
                Cookies & Analytics
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                This foundation utilizes minimal tracking to optimize the
                viewing experience and monitor system performance.
              </p>
            </div>
            <div className="mt-2 flex gap-3">
              <button
                onClick={handleAccept}
                className="bg-primary hover:bg-primary-hover flex-1 rounded px-4 py-3 font-mono text-xs tracking-widest text-white uppercase transition-colors"
              >
                Acknowledge
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
