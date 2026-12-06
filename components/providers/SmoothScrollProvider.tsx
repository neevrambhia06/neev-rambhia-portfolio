"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { type ChapterId, chapters, firstChapter } from "@/lib/chapters";
import { prefersReducedMotion } from "@/lib/motion";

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
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}

/** The root Lenis instance, for the plain helpers below. */
let rootLenis: Lenis | undefined;

function LenisBridge() {
  const lenis = useLenis();
  useEffect(() => {
    rootLenis = lenis;
    return () => {
      if (rootLenis === lenis) rootLenis = undefined;
    };
  }, [lenis]);
  return null;
}

/**
 * The hero holds scrolling (Lenis stopped, body overflow hidden) until it's
 * released; navigating or locking for the menu releases it first.
 */
const releaseHero = () => window.dispatchEvent(new Event("hero:unlock"));

/**
 * Scroll the home page to a chapter, clearing the fixed nav, then move focus
 * there so keyboard and screen-reader users carry on from the chapter.
 * Chapter 00 is the top of the page. Does nothing for a chapter that isn't on
 * the page.
 */
export function scrollToChapter(id: ChapterId) {
  releaseHero();

  const element = document.getElementById(id);
  const isTop = id === firstChapter.id;
  if (!element && !isTop) return;

  // html's scroll-padding-top is the nav height (--nav-height), so hash
  // jumps and these scrolls clear the bar by the same amount.
  const navHeight = parseFloat(
    getComputedStyle(document.documentElement).scrollPaddingTop
  );
  // Chapter 00 always goes to 0, whatever its element's position.
  const top =
    element && !isTop
      ? element.getBoundingClientRect().top + window.scrollY - navHeight
      : 0;
  const immediate = prefersReducedMotion();

  if (rootLenis) {
    rootLenis.scrollTo(top, {
      immediate,
      duration: 1.2,
      force: true,
    });
  } else {
    window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
  }

  focusChapter(id);
}

/**
 * Move focus to a chapter without scrolling, so keyboard and screen-reader
 * users carry on from there. Chapter 00, until it has an element, focuses the
 * main landmark.
 */
export function focusChapter(id: ChapterId) {
  const target =
    document.getElementById(id) ?? document.getElementById("main-content");
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

/**
 * Hold the page still (the menu overlay is open). Returns the release, which
 * puts back what it found.
 */
export function lockScroll() {
  // Otherwise focus moving into the menu releases the hero mid-lock, which
  // restarts Lenis behind the menu.
  releaseHero();
  const lenis = rootLenis;
  const wasStopped = lenis?.isStopped ?? false;
  const root = document.documentElement;
  const previousOverflow = root.style.overflow;
  lenis?.stop();
  // Lenis only blocks wheel input; this blocks touch, keys and the scrollbar.
  root.style.overflow = "hidden";
  return () => {
    root.style.overflow = previousOverflow;
    if (!wasStopped) lenis?.start();
  };
}

/**
 * Arriving on the home page at "/#chapter" (a link from another page, Back),
 * the router scrolls to the hash itself: html's scroll-padding-top clears the
 * nav. This moves focus there too, as a chapter link on the home page does.
 * Mount once, in a component that outlives routes.
 */
export function useHashChapterFocus(pathname: string) {
  useEffect(() => {
    if (pathname !== "/") return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const chapter = chapters.find((c) => c.id === id);
    if (!chapter) return;
    const frame = requestAnimationFrame(() => focusChapter(chapter.id));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
}
