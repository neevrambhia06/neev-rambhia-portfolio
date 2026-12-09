"use client";

import { useEffect, useRef } from "react";
import { screenCovered, subscribeCover } from "@/lib/cover";

/** Petals at 1440px wide; the count scales with the width between these. */
const PETALS_AT_1440 = 20;
const MIN_PETALS = 10;
const MAX_PETALS = 28;
/** Petal length in px, smallest to largest. */
const MIN_SIZE = 6;
const MAX_SIZE = 15;
const ALPHA = 0.85;
/** Longest step in seconds, so a dropped frame doesn't jump the petals. */
const MAX_STEP = 0.05;
/** Skip frames sooner than this (ms), so 120 Hz screens draw at 60 fps. */
const MIN_FRAME = 1000 / 60 - 2;
const COLOR_VARS = ["--petal-1", "--petal-2", "--petal-3", "--petal-4"];
/**
 * Scroll parallax: the share of the scroll speed a petal moves against the
 * scroll, from the farthest petal to the nearest, so they hang in the air
 * rather than ride the glass.
 */
const MIN_PARALLAX = 0.03;
const MAX_PARALLAX = 0.1;
/** Scroll speeds above this (px per second) count as this. */
const MAX_SCROLL_SPEED = 2500;
/** A frame that moves the page further (px) is a jump, not a scroll. */
const MAX_SCROLL_STEP = 600;
/** Time constant (s) of the eased scroll speed the petals follow. */
const SCROLL_EASE = 0.25;
/**
 * How far past the top or bottom edge (px) a petal goes before it's
 * replaced, so one brought in from below isn't gone again at once.
 */
const EDGE_MARGIN = 60;

type Petal = {
  /** Centre of the sway, and the petal's height on the canvas, in px. */
  x: number;
  y: number;
  size: number;
  /** Fall and wind, px per second. */
  vy: number;
  vx: number;
  /** Sideways sway: amplitude in px, speed and phase in radians. */
  swayAmp: number;
  swaySpeed: number;
  swayPhase: number;
  /** Turn in the plane, radians and radians per second. */
  rotation: number;
  spin: number;
  /** The 3D flip: scaleY follows cos(flip). */
  flip: number;
  flipSpeed: number;
  /** Share of the scroll speed it moves against the scroll. */
  parallax: number;
  color: string;
};

/** Where a new petal starts: anywhere, above the top or below the bottom. */
type Start = "anywhere" | "top" | "bottom";

/**
 * Flame Orange petals drifting down the whole site on one fixed canvas, over
 * the body's Jet Black and under everything else (z-index -10 in the root
 * stacking context). Decorative only: aria-hidden and no pointer events.
 * Load it through SakuraRainLazy, once, from the root layout, so it lives
 * across page changes. One loop, capped at 60 fps and stopped in hidden
 * tabs and under a full-screen cover (lib/cover: the menu, the page-change
 * curtain), keeps its state outside React. Scrolling nudges the petals
 * the other way, nearer ones more.
 */
export function SakuraRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const styles = getComputedStyle(canvas);
    const colors = COLOR_VARS.map((name) =>
      styles.getPropertyValue(name).trim()
    ).filter(Boolean);
    const petal = petalPath();
    const petals: Petal[] = [];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let last = 0;
    /** Kept by a scroll listener, so the loop never reads layout itself. */
    let scroll = window.scrollY;
    let lastScroll = scroll;
    /** Eased scroll speed, px per second; positive scrolls down. */
    let scrollSpeed = 0;

    const spawn = (start: Start): Petal => {
      // Nearer petals are bigger, fall faster and drift further.
      const depth = Math.random() ** 1.5;
      const size = MIN_SIZE + depth * (MAX_SIZE - MIN_SIZE);
      let y = Math.random() * height;
      if (start === "top") y = -size - Math.random() * 40;
      if (start === "bottom") y = height + size + Math.random() * 40;
      return {
        // The wind carries petals right, so some start left of the edge.
        x: (Math.random() * 1.15 - 0.15) * width,
        y,
        size,
        vy: 26 + depth * 40 + Math.random() * 10,
        vx: 10 + depth * 14,
        swayAmp: (8 + Math.random() * 16) * (0.6 + 0.4 * depth),
        swaySpeed: (0.35 + Math.random() * 0.45) * Math.PI * 2,
        swayPhase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        spin: (0.3 + Math.random() * 0.8) * (Math.random() < 0.5 ? -1 : 1),
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 1.2 + Math.random() * 1.8,
        parallax: MIN_PARALLAX + depth * (MAX_PARALLAX - MIN_PARALLAX),
        color: colors[Math.floor(Math.random() * colors.length)] ?? "",
      };
    };

    const followScroll = (dt: number) => {
      const delta = scroll - lastScroll;
      lastScroll = scroll;
      if (!dt) return;
      // A jump (a new page, a hash link) is no wind: ease back to still.
      const speed =
        Math.abs(delta) > MAX_SCROLL_STEP
          ? 0
          : Math.max(-MAX_SCROLL_SPEED, Math.min(MAX_SCROLL_SPEED, delta / dt));
      scrollSpeed += (speed - scrollSpeed) * (1 - Math.exp(-dt / SCROLL_EASE));
    };

    const step = (dt: number) => {
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += (p.vy - scrollSpeed * p.parallax) * dt;
        p.x += p.vx * dt;
        p.swayPhase += p.swaySpeed * dt;
        p.rotation += p.spin * dt;
        p.flip += p.flipSpeed * dt;
        const gone =
          p.y - p.size > height + EDGE_MARGIN ||
          p.x - p.swayAmp - p.size > width;
        if (gone) petals[i] = spawn("top");
        // Blown up past the top by a scroll down: back in from below.
        else if (p.y + p.size < -EDGE_MARGIN) petals[i] = spawn("bottom");
      }
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = ALPHA;
      for (const p of petals) {
        const x = p.x + Math.sin(p.swayPhase) * p.swayAmp;
        const cos = Math.cos(p.rotation);
        const sin = Math.sin(p.rotation);
        const sx = p.size * dpr;
        // Never quite edge-on, so a flipping petal thins but doesn't vanish.
        const flip = Math.cos(p.flip);
        const sy = sx * Math.sign(flip) * Math.max(Math.abs(flip), 0.08);
        ctx.setTransform(
          cos * sx,
          sin * sx,
          -sin * sy,
          cos * sy,
          x * dpr,
          p.y * dpr
        );
        ctx.fillStyle = p.color;
        ctx.fill(petal);
      }
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (last && now - last < MIN_FRAME) return;
      const dt = last ? Math.min((now - last) / 1000, MAX_STEP) : 0;
      last = now;
      followScroll(dt);
      step(dt);
      draw();
    };

    const sync = () => {
      const run = !document.hidden && !screenCovered() && width > 0;
      if (run && !frame) {
        last = 0;
        scrollSpeed = 0;
        frame = requestAnimationFrame(tick);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const resize = ([entry]: ResizeObserverEntry[]) => {
      const box = entry.contentRect;
      // Stretch the fall to the new size, so the petals stay spread out
      // instead of the ones left outside respawning together as a band.
      if (width > 0 && height > 0) {
        for (const p of petals) {
          p.x *= box.width / width;
          p.y *= box.height / height;
        }
      }
      width = box.width;
      height = box.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const count = Math.min(
        MAX_PETALS,
        Math.max(MIN_PETALS, Math.round((PETALS_AT_1440 * width) / 1440))
      );
      while (petals.length < count) petals.push(spawn("anywhere"));
      petals.length = count;

      // Resizing clears the canvas: paint now rather than wait for a frame.
      draw();
      canvas.dataset.ready = "";
      sync();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const onScroll = () => {
      scroll = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", sync);
    const unsubscribeCover = subscribeCover(sync);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", sync);
      unsubscribeCover();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      // h-lvh rather than bottom-0: the canvas keeps its size as a phone's
      // address bar slides, instead of being cleared and redrawn mid-scroll.
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100"
    />
  );
}

/**
 * A petal one unit long, base at the bottom (y 0.5) and a notched tip at the
 * top (y -0.5), widest just below the tip.
 */
function petalPath() {
  const path = new Path2D();
  path.moveTo(0, 0.5);
  path.bezierCurveTo(-0.3, 0.32, -0.46, -0.22, -0.13, -0.5);
  path.lineTo(0, -0.38);
  path.lineTo(0.13, -0.5);
  path.bezierCurveTo(0.46, -0.22, 0.3, 0.32, 0, 0.5);
  path.closePath();
  return path;
}
