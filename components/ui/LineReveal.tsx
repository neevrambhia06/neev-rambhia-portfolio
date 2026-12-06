"use client";

import { useEffect, useRef, useState } from "react";
import { inView, useReducedMotion } from "framer-motion";

type LineRevealProps = {
  /** Text set with <Words>, in one or more paragraphs. */
  children: React.ReactNode;
  className?: string;
};

/** still: visible. waiting: hidden until it scrolls in. revealing: rising in. */
type State = "still" | "waiting" | "revealing";

/**
 * Text whose lines rise in one after another, top to bottom, the first time
 * it scrolls into view. Lines run on across paragraphs. Which words share a
 * line is measured when the reveal starts, so it follows the layout of the
 * moment; the motion itself is CSS (data-line-reveal in app/globals.css).
 *
 * Like Reveal: the server HTML is the finished, visible text, so it shows
 * without JS. After hydration only text that starts below the viewport is
 * hidden; under prefers-reduced-motion nothing is.
 */
export function LineReveal({ children, className }: LineRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [state, setState] = useState<State>("still");

  useEffect(() => {
    const el = ref.current;
    // Measured after hydration: only hide what the reader can't see yet.
    if (
      reduceMotion ||
      !el ||
      el.getBoundingClientRect().top <= window.innerHeight
    ) {
      return;
    }
    setState("waiting");
    // Stops observing after the first entry.
    const stop = inView(
      el,
      () => {
        numberLines(el);
        setState("revealing");
      },
      { margin: "0px 0px -10% 0px" }
    );
    return () => {
      stop();
      // Never leave text hidden with nothing watching to reveal it.
      setState((s) => (s === "waiting" ? "still" : s));
    };
  }, [reduceMotion]);

  return (
    <div ref={ref} data-line-reveal={state} className={className}>
      {children}
    </div>
  );
}

/** Numbers each word with its line (--line), counting down the whole block. */
function numberLines(root: HTMLElement) {
  let line = -1;
  let lineTop = Number.NEGATIVE_INFINITY;
  for (const word of root.querySelectorAll<HTMLElement>("[data-word]")) {
    // Every word is lowered by the same amount while waiting, so comparing
    // their boxes still finds the lines.
    const { top } = word.getBoundingClientRect();
    if (Math.abs(top - lineTop) > 1) {
      line += 1;
      lineTop = top;
    }
    word.style.setProperty("--line", String(line));
  }
}
