"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { primaryNav } from "@/lib/navigation";
import { LogoWordmark } from "@/components/ui/Logo";
import { useLenis } from "lenis/react";

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    if (lenis) {
      lenis.scrollTo(id, { offset: -100, duration: 1.2 });
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 flex justify-center pt-6 px-4 pointer-events-none">
      {/* Mobile Branding (visible only when nav is closed or on very small screens) */}
      <div className="absolute left-6 top-8 pointer-events-auto md:hidden">
         <LogoWordmark className="text-text-primary h-6 w-auto" />
      </div>

      <motion.nav
        layout
        initial={false}
        animate={{
          width: isOpen ? 320 : hasScrolled ? 140 : 180,
          borderRadius: isOpen ? 24 : 9999,
          backgroundColor: isOpen ? "rgba(255, 255, 255, 0.98)" : "rgba(255, 255, 255, 0.8)",
        }}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 25,
          mass: 0.8
        }}
        className="pointer-events-auto overflow-hidden border border-border-strong/20 shadow-[0_8px_32px_rgba(0,0,0,0.04)] backdrop-blur-xl"
      >
        <motion.button
          layout="position"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="w-full flex items-center justify-between px-6 h-12 text-[15px] font-medium text-text-primary hover:text-accent transition-colors"
        >
          <motion.span layout="position">
            {isOpen ? "Close" : "Menu"}
          </motion.span>
          <motion.div
            layout="position"
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="text-text-secondary"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="px-6 pb-6 flex flex-col gap-2"
            >
              <div className="h-px w-full bg-border-strong/20 my-2" />
              
              <div className="flex flex-col gap-1">
                {primaryNav.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 + 0.1, type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => scrollTo(`/#${item.id}`)}
                    className="flex items-center justify-between text-left group py-2"
                  >
                    <span className="text-xl font-heading font-medium text-text-primary group-hover:text-accent transition-colors">
                      {item.label}
                    </span>
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:text-accent transition-all -translate-x-4 group-hover:translate-x-0" />
                  </motion.button>
                ))}
                
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: primaryNav.length * 0.04 + 0.1, type: "spring", stiffness: 300, damping: 20 }}
                  onClick={() => scrollTo("/#contact")}
                  className="flex items-center justify-between text-left group mt-4 pt-4 border-t border-border-strong/20"
                >
                  <span className="text-lg font-medium text-text-primary group-hover:text-accent transition-colors">
                    Get in touch
                  </span>
                  <ArrowUpRight size={16} className="text-text-secondary group-hover:text-accent transition-colors" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
