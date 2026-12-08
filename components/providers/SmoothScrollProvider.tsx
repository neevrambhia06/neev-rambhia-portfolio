"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import {
  type ChapterId,
  chapterForAlias,
  firstChapter,
  isChapterId,
} from "@/lib/chapters";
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
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: !prefersReduced,
        virtualScroll: leaveShiftWheel,
      }}
    >
      <LenisBridge />
      <RouteScroll />
      {children}
    </ReactLenis>
  );
}

/**
 * Lenis leaves a sideways gesture (|deltaX| ≥ |deltaY|) over an element with
 * data-lenis-prevent-horizontal to the browser, and smooth-scrolls the page
 * for the rest. Shift+wheel is sideways too, but some browsers report it as
 * deltaY: leave that to the browser as well, which scrolls the element across.
 */
function leaveShiftWheel({ event }: VirtualScrollData) {
  return !(
    event instanceof WheelEvent &&
    event.shiftKey &&
    event.target instanceof Element &&
    event.target.closest("[data-lenis-prevent-horizontal]")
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
 * Where a new page starts. A link to another page starts at its top: Next
 * scrolls there too, but if Lenis is still easing from the last wheel or
 * swipe, it writes the old page's position back on the next frame (clamped
 * to the new page's height). Jumping through Lenis cancels that ease.
 * Runs before paint, under the page curtain (app/template.tsx).
 *
 * Left alone: a link with a hash ("/#work"), which Next scrolls to and
 * useChapterHash focuses; Back and Forward, where Next and the browser
 * restore the position the page was left at; and the first page of a visit.
 */
function RouteScroll() {
  const pathname = usePathname();
  const lenis = useLenis();
  const previous = useRef(pathname);
  /** The path Back or Forward is going to, until that page renders. */
  const traversing = useRef<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      traversing.current = window.location.pathname;
      // Stop a running ease where it is, so the restored position sticks.
      rootLenis?.scrollTo(window.scrollY, { immediate: true, force: true });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useLayoutEffect(() => {
    if (pathname === previous.current) return;
    previous.current = pathname;
    const restoring = traversing.current === pathname;
    traversing.current = null;
    if (restoring || window.location.hash) return;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return null;
}

type ScrollOptions = {
  /** Jump, as a native anchor link does. Reduced motion always jumps. */
  instant?: boolean;
};

/**
 * Scroll the home page to a chapter, clearing the fixed nav, then move focus
 * there so keyboard and screen-reader users carry on from the chapter.
 * Chapter 00 is the top of the page. Does nothing for a chapter that isn't on
 * the page.
 */
export function scrollToChapter(
  id: ChapterId,
  { instant = false }: ScrollOptions = {}
) {
  if (id === firstChapter.id) {
    // Chapter 00 always goes to 0, whatever its element's position.
    glideTo(0, instant);
    focusChapter(id);
    return;
  }
  const element = document.getElementById(id);
  if (element) scrollToElement(element, { instant });
}

/**
 * Scroll to an element, clearing the fixed nav, then move focus to it, as
 * scrollToChapter does for a chapter. It stops where a hash link to the
 * element would: html's scroll-padding-top (the nav height, --nav-height)
 * plus the element's own scroll-margin-top above it.
 */
export function scrollToElement(
  element: HTMLElement,
  { instant = false }: ScrollOptions = {}
) {
  const offset =
    parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) +
    parseFloat(getComputedStyle(element).scrollMarginTop);
  glideTo(
    element.getBoundingClientRect().top + window.scrollY - offset,
    instant
  );
  focusTarget(element);
}

/** Ease to `top` (px from the top) through Lenis when it runs, or jump. */
function glideTo(top: number, instant: boolean) {
  const immediate = instant || prefersReducedMotion();
  if (rootLenis) {
    // Lenis caches the page size (re-measured on a 250ms debounce) and clamps
    // scrollTo to it; right after a route change it is still the previous
    // page's, which would cut the scroll short. Measure only: no reset.
    rootLenis.dimensions.resize();
    rootLenis.scrollTo(top, {
      immediate,
      duration: 1.2,
      force: true,
    });
  } else {
    window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
  }
}

/**
 * Scroll the page to `top` (px from the top), through Lenis when it runs so
 * the move eases like a wheel scroll. `instant` (a drag) and reduced motion
 * jump.
 */
export function scrollPageTo(
  top: number,
  { instant = false }: ScrollOptions = {}
) {
  const immediate = instant || prefersReducedMotion();
  if (rootLenis) {
    rootLenis.scrollTo(top, { immediate, duration: 0.8 });
  } else {
    window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
  }
}

/**
 * Move the page `delta` px as one wheel tick does: eased by Lenis, adding to
 * a scroll already under way, and kept between `min` and `max`. Returns
 * false when it can't move (already at that edge, or the page is locked), so
 * the caller can leave the event to the browser.
 */
export function nudgePage(delta: number, min: number, max: number) {
  const lenis = rootLenis;
  if (lenis?.isStopped) return false;
  const from = lenis ? lenis.targetScroll : window.scrollY;
  const to = Math.min(max, Math.max(min, from + delta));
  if (Math.abs(to - from) < 0.5) return false;
  if (lenis) {
    const { lerp, duration, easing } = lenis.options;
    lenis.scrollTo(to, { programmatic: false, lerp, duration, easing });
  } else {
    window.scrollTo({ top: to, behavior: "instant" });
  }
  return true;
}

/**
 * Move focus to a chapter without scrolling, so keyboard and screen-reader
 * users carry on from there. Chapter 00, until it has an element, focuses the
 * main landmark.
 */
export function focusChapter(id: ChapterId) {
  const target =
    document.getElementById(id) ?? document.getElementById("main-content");
  if (target) focusTarget(target);
}

/** Focus without scrolling; tabindex -1 lets code focus a non-control. */
function focusTarget(target: HTMLElement) {
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

/**
 * Hold the page still (the menu overlay is open). Returns the release, which
 * puts back what it found.
 */
export function lockScroll() {
  const lenis = rootLenis;
  const wasStopped = lenis?.isStopped ?? false;
  const root = document.documentElement;
  const previousOverflow = root.style.overflow;
  const previousGutter = root.style.scrollbarGutter;
  lenis?.stop();
  // A classic scrollbar takes up room: hold that room while it's hidden, so
  // the page doesn't jump sideways. Overlay scrollbars take none.
  if (window.innerWidth > root.clientWidth) {
    root.style.scrollbarGutter = "stable";
  }
  // Lenis only blocks wheel input; this blocks touch, keys and the scrollbar.
  root.style.overflow = "hidden";
  return () => {
    root.style.overflow = previousOverflow;
    root.style.scrollbarGutter = previousGutter;
    if (!wasStopped) lenis?.start();
  };
}

/** The URL hash without "#", decoded; "" when it's malformed ("#%E0"). */
function readHash() {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return "";
  }
}

/**
 * Arriving at a hash on the home page: by route change (a link from another
 * page, Back), on load, or by a hash change on the page.
 * - "/#chapter": the browser or router has already scrolled there (html's
 *   scroll-padding-top clears the nav); this moves focus there too, as a
 *   chapter link on the home page does.
 * - An old anchor ("/#projects"): rewritten to its chapter ("/#work") and
 *   jumped to, as a native anchor would.
 * Mount once, in a component that outlives routes (the nav).
 */
export function useChapterHash(pathname: string) {
  useEffect(() => {
    if (pathname !== "/") return;
    const arrive = () => {
      const hash = readHash();
      const moved = chapterForAlias(hash);
      if (moved) {
        window.history.replaceState(window.history.state, "", `#${moved}`);
        scrollToChapter(moved, { instant: true });
      } else if (isChapterId(hash)) {
        focusChapter(hash);
      }
    };
    arrive();
    window.addEventListener("hashchange", arrive);
    return () => {
      window.removeEventListener("hashchange", arrive);
    };
  }, [pathname]);
}
