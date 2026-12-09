"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { coverScreen } from "@/lib/cover";
import { prefersReducedMotion } from "@/lib/motion";

/** In and out, as the intro's curtain moves. */
const easeInOut = [0.76, 0, 0.24, 1] as const;

// False until the first page has mounted after a full load. That page shows
// its server HTML as is; only later pages (client navigations) get a curtain.
let hasHydrated = false;

/**
 * Wraps every page. Each route sits under the (site) group, so Next keys this
 * template the same for all of them and never remounts it: the curtain is
 * keyed by the pathname instead, so it plays on every page change (a hash
 * or search change on the same page doesn't count).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      {children}
      <PageCurtain key={pathname} />
    </>
  );
}

/**
 * A Jet Black curtain that covers the new page the moment it renders, then
 * lifts off it (about half a second). Decorative: aria-hidden and no pointer
 * events, so the page underneath can be read and used throughout. Skipped
 * under reduced motion. Focus moves to the new page's main landmark, unless
 * the link was to a chapter ("/#work"), which takes focus itself.
 */
function PageCurtain() {
  // State, not the module flag: Strict Mode runs the first page's effect
  // twice, and the second run must still know it's the first page.
  const [firstPage] = useState(() => !hasHydrated);
  const [play] = useState(() => !firstPage && !prefersReducedMotion());
  const [lifting, setLifting] = useState(false);
  const [lifted, setLifted] = useState(false);

  // The screen is covered (the petals pause) until the curtain starts to lift.
  useEffect(
    () => (play && !lifting ? coverScreen() : undefined),
    [play, lifting]
  );

  useEffect(() => {
    hasHydrated = true;
    if (firstPage || window.location.hash) return;
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [firstPage]);

  if (!play || lifted) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="bg-bg pointer-events-none fixed inset-0 z-[55]"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.5, ease: easeInOut, delay: 0.08 }}
      // The first frame of the lift (after its delay; onAnimationStart
      // fires before the delay).
      onUpdate={() => {
        if (!lifting) setLifting(true);
      }}
      onAnimationComplete={() => setLifted(true)}
    />
  );
}
