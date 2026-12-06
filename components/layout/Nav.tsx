"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { navCta, primaryNav } from "@/lib/navigation";
import { LogoWordmark } from "@/components/ui/Logo";
import { useLenis } from "lenis/react";
import { usePathname, useRouter } from "next/navigation";

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const lenis = useLenis();
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLButtonElement>(null);

  // While open: focus the first item, and let Escape close the menu and return focus to the toggle.
  useEffect(() => {
    if (!isOpen) return;
    firstItemRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Last value passed to setHasScrolled, so scroll events only re-render when it flips.
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 20;
      if (next === hasScrolledRef.current) return;
      hasScrolledRef.current = next;
      setHasScrolled(next);
    };
    handleScroll(); // A page loaded mid-scroll starts in the right state.
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);

    // If not on home page, navigate to home page with hash
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }

    // Release the hero's scroll lock first. force: Lenis may still be stopped by the lock.
    window.dispatchEvent(new Event("hero:unlock"));

    // If on home page, use smooth scroll
    const targetId = `#${id}`;
    if (lenis) {
      if (prefersReducedMotion) {
        lenis.scrollTo(targetId, {
          offset: -100,
          immediate: true,
          force: true,
        });
      } else {
        lenis.scrollTo(targetId, { offset: -100, duration: 1.2, force: true });
      }
    } else {
      document.querySelector(targetId)?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }

    // Continue keyboard and screen-reader users from the section, not the top of the page.
    const target = document.getElementById(id);
    if (target) {
      if (!target.hasAttribute("tabindex"))
        target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-6">
      <div className="pointer-events-auto absolute top-8 left-6 md:hidden">
        <LogoWordmark className="text-text h-6 w-auto" />
      </div>

      <motion.nav
        aria-label="Main"
        data-open={isOpen ? "" : undefined}
        layout
        initial={false}
        animate={{
          borderRadius: isOpen ? 24 : 9999,
        }}
        style={{
          width: isOpen ? 320 : hasScrolled ? 140 : 180,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 35,
          mass: 1,
        }}
        // Closed: the glass pill. Open: a solid surface (no blur to compute under it),
        // so the menu reads over any content.
        className="glass data-open:bg-surface ease-expo pointer-events-auto flex flex-col overflow-hidden transition-[background-color,backdrop-filter] duration-200 data-open:backdrop-filter-none"
      >
        <motion.button
          ref={toggleRef}
          layout="position"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="site-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          // Inset focus ring: the pill's overflow-hidden would clip an outside one.
          className="text-text hover:text-accent text-button flex h-12 w-full shrink-0 items-center justify-between rounded-full px-6 font-medium transition-colors focus-visible:-outline-offset-2"
        >
          <motion.span layout="position">
            {isOpen ? "Close" : "Menu"}
          </motion.span>
          <motion.div
            layout="position"
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="text-text-muted"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.div>
        </motion.button>

        <AnimatePresence mode="popLayout">
          {isOpen && (
            <motion.div
              id="site-menu"
              initial={{ opacity: 0, filter: "blur(4px)", y: -10, scale: 0.98 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0, scale: 1 }}
              exit={{ opacity: 0, filter: "blur(4px)", y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
              className="flex w-full origin-top flex-col gap-2 px-6 pb-6"
            >
              <div className="bg-hairline my-2 h-px w-full" />

              <div className="flex flex-col gap-1">
                {primaryNav.map((item, idx) => (
                  <button
                    key={item.id}
                    ref={idx === 0 ? firstItemRef : undefined}
                    onClick={() => scrollTo(item.id)}
                    className="group flex items-center justify-between py-2 text-left"
                  >
                    <span className="font-heading text-text group-hover:text-accent text-xl font-medium transition-colors">
                      {item.label}
                    </span>
                    <ArrowRight
                      size={16}
                      className="group-hover:text-accent -translate-x-4 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </button>
                ))}

                <button
                  onClick={() => scrollTo(navCta.id)}
                  className="group border-hairline mt-4 flex items-center justify-between border-t pt-4 text-left"
                >
                  <span className="text-text group-hover:text-accent text-lg font-medium transition-colors">
                    {navCta.label}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-text-muted group-hover:text-accent transition-colors"
                  />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
