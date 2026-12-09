"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { introPlaying, subscribeIntro } from "@/lib/intro";

const SakuraRain = dynamic(
  () => import("./SakuraRain").then((mod) => mod.SakuraRain),
  { ssr: false }
);

/** The hero is in view: the intro isn't playing over it. */
const introClear = () => !introPlaying();
/** The server can't know the motion setting or the intro: render nothing. */
const onServer = () => false;

/**
 * SakuraRain, fetched only in the browser and only without reduced motion:
 * the server HTML has none of it and First Load JS only this loader. It waits for the
 * intro's curtain to lift, which keeps the intro's frames free and starts
 * the petals with the headline's reveal. Before hydration it renders the same
 * nothing as the server.
 */
export function SakuraRainLazy({ className }: { className?: string }) {
  const ready = useSyncExternalStore(subscribeIntro, introClear, onServer);
  const reduceMotion = useReducedMotion();

  if (!ready || reduceMotion) return null;
  return <SakuraRain className={className} />;
}
