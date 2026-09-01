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
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-sm z-50 p-6 bg-bg-elevated border border-border-strong rounded-lg shadow-card-hover"
        >
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="font-heading font-bold text-text-primary mb-2">Cookies & Analytics</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                This foundation utilizes minimal tracking to optimize the viewing experience and monitor system performance.
              </p>
            </div>
            <div className="flex gap-3 mt-2">
              <button
                onClick={handleAccept}
                className="flex-1 bg-primary text-white hover:bg-primary-hover font-mono text-xs uppercase tracking-widest py-3 px-4 rounded transition-colors"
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