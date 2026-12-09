"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { introPlaying, subscribeIntro } from "@/lib/intro";

const SakuraRain = dynamic(
  () => import("./SakuraRain").then((mod) => mod.SakuraRain),
  { ssr: false }
);

const introClear = () => !introPlaying();
/** The server can't know the motion setting or the intro: render nothing. */
const onServer = () => false;

/**
 * SakuraRain, fetched only in the browser and only without reduced motion:
 * the server HTML has none of it and First Load JS only this loader. On the
 * home page it waits for the intro's curtain to lift, which keeps the
 * intro's frames free and starts the petals with the headline's reveal.
 * Other pages have no intro (html[data-intro] can still say "play" there,
 * until home plays it), so they start at once. Once started the petals stay,
 * even if a later visit to home plays the intro over them. Until hydration
 * (effects don't run before it) it renders the same nothing as the server.
 * Render it once, in the root layout, which stays mounted across page
 * changes.
 */
export function SakuraRainLazy() {
  const pathname = usePathname();
  const introDone = useSyncExternalStore(subscribeIntro, introClear, onServer);
  const reduceMotion = useReducedMotion();
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (introDone || pathname !== "/") setStarted(true);
  }, [introDone, pathname]);

  if (!started || reduceMotion) return null;
  return <SakuraRain />;
}
