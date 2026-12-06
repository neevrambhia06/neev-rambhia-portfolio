"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // ReactLenis rebuilds its Lenis instance when options change (it keys its
  // setup effect on the serialized options) without remounting children, so
  // toggling smoothWheel here is safe after hydration.
  const prefersReduced = useReducedMotion();

  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: !prefersReduced }}>
      {children}
    </ReactLenis>
  );
}
