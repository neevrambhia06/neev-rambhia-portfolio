"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type CarouselControlsProps = {
  targetId: string;
  label: string;
};

const buttonClass =
  "flex size-[2.75rem] items-center justify-center rounded-full border border-border-strong bg-bg-elevated text-text-primary shadow-sm transition-colors hover:border-accent hover:text-accent aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:border-border-strong aria-disabled:hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Prev/next buttons for a scroll-snap track, for people who can't swipe.
export function CarouselControls({ targetId, label }: CarouselControlsProps) {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = document.getElementById(targetId);
    if (!track) return;
    const update = () => {
      setAtStart(track.scrollLeft <= 1);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  const step = (direction: 1 | -1) => {
    const track = document.getElementById(targetId);
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    track.scrollBy({
      left: direction * (card.offsetWidth + 24),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div role="group" aria-label={label} className="flex justify-end gap-3">
      <button
        type="button"
        aria-label="Previous project"
        aria-disabled={atStart}
        onClick={() => {
          if (!atStart) step(-1);
        }}
        className={buttonClass}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Next project"
        aria-disabled={atEnd}
        onClick={() => {
          if (!atEnd) step(1);
        }}
        className={buttonClass}
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
