"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Petals at 1440px wide; the count scales with the width between these. */
const PETALS_AT_1440 = 28;
const MIN_PETALS = 12;
const MAX_PETALS = 40;
/** Petal length in px, smallest to largest. */
const MIN_SIZE = 6;
const MAX_SIZE = 15;
const ALPHA = 0.85;
/** Longest step in seconds, so a dropped frame doesn't jump the petals. */
const MAX_STEP = 0.05;
/** Skip frames sooner than this (ms), so 120 Hz screens draw at 60 fps. */
const MIN_FRAME = 1000 / 60 - 2;
const COLOR_VARS = ["--petal-1", "--petal-2", "--petal-3", "--petal-4"];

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
  color: string;
};

/**
 * Flame Orange petals drifting down the hero on one canvas. Decorative only:
 * aria-hidden, no pointer events, and absolutely positioned so it takes no
 * space. Load it through SakuraRainLazy. The loop runs only while the canvas
 * is on screen and the tab is visible, and keeps its state outside React.
 */
export function SakuraRain({ className }: { className?: string }) {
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
    let onScreen = false;
    let tabVisible = !document.hidden;

    const spawn = (seeded: boolean): Petal => {
      // Nearer petals are bigger, fall faster and drift further.
      const depth = Math.random() ** 1.5;
      const size = MIN_SIZE + depth * (MAX_SIZE - MIN_SIZE);
      return {
        // The wind carries petals right, so some start left of the edge.
        x: (Math.random() * 1.15 - 0.15) * width,
        y: seeded ? Math.random() * height : -size - Math.random() * 40,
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
        color: colors[Math.floor(Math.random() * colors.length)] ?? "",
      };
    };

    const step = (dt: number) => {
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        p.swayPhase += p.swaySpeed * dt;
        p.rotation += p.spin * dt;
        p.flip += p.flipSpeed * dt;
        const gone = p.y - p.size > height || p.x - p.swayAmp - p.size > width;
        if (gone) petals[i] = spawn(false);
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
      step(dt);
      draw();
    };

    const sync = () => {
      const run = onScreen && tabVisible && width > 0;
      if (run && !frame) {
        last = 0;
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
      while (petals.length < count) petals.push(spawn(true));
      petals.length = count;

      // Resizing clears the canvas: paint now rather than wait for a frame.
      draw();
      canvas.dataset.ready = "";
      sync();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      tabVisible = !document.hidden;
      sync();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100",
        className
      )}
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
