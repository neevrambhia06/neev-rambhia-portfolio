"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  type MotionValue,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  nudgePage,
  scrollPageTo,
} from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

/** Pinned from lg (64rem), the same breakpoint as Tailwind's lg. */
const WIDE = "(min-width: 64rem)";

/** Page scroll per card while pinned, in svh. */
const SCROLL_PER_CARD = 80;

/** How much slower a card's picture moves than the card. */
const PARALLAX = 0.08;

/** A mouse drag past this (px) moves on to the next card in its direction. */
const DRAG_COMMIT = 40;

type CarouselState = {
  /** How far the track has moved left, in px (≤ 0), in either mode. */
  shift: MotionValue<number>;
  /** False under reduced motion: pictures hold still. */
  parallax: boolean;
  track: React.RefObject<HTMLUListElement | null>;
};

const CarouselContext = createContext<CarouselState | null>(null);

type ProjectCarouselProps = {
  count: number;
  /** Names the list of cards for screen readers. */
  label: string;
  /** The chapter heading row, pinned along with the cards. */
  header: React.ReactNode;
  /** One <ProjectCard> (an <li data-card>) per project. */
  children: React.ReactNode;
};

/**
 * The project cards, in one of two modes.
 *
 * Pinned (lg and up, motion allowed): the chapter sticks to the screen
 * inside a wrapper SCROLL_PER_CARD svh tall per card, and scrolling down
 * slides the track left. A sideways wheel or trackpad swipe, or a mouse
 * drag, over the cards moves it too, by scrolling the page to match.
 * Native (below lg, under reduced motion, before hydration and without JS):
 * a horizontal scroll-snap row that swipes, drags with a mouse, and steps
 * with prev/next buttons.
 *
 * Either way the wheel is split by direction: Lenis smooth-scrolls the page
 * for a vertical one, and leaves a sideways one (or Shift+wheel) to the row
 * (data-lenis-prevent-horizontal). Leaving it every wheel over the row would
 * stall the page there: a native scroll that Lenis, still easing from the
 * ticks before, writes over on every frame.
 *
 * Either way, a card that takes keyboard focus is brought into view: while
 * pinned, by scrolling the page to the point where the track shows it.
 */
export function ProjectCarousel({
  count,
  label,
  header,
  children,
}: ProjectCarouselProps) {
  const reduceMotion = useReducedMotion();
  const wide = useMatches(WIDE);
  const pinned = wide && !reduceMotion;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  /** How far the pinned track travels, in px. */
  const distance = useMotionValue(0);
  const shift = useMotionValue(0);
  const progress = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  // The array form keeps this off Motion's native ScrollTimeline path.
  const x = useTransform(
    [scrollYProgress, distance],
    ([p, d]: number[]) => -p * d
  );

  useMotionValueEvent(x, "change", (latest) => {
    if (pinned) shift.set(latest);
  });
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!pinned) return;
    progress.set(latest);
  });

  // Pinned: measure how far the track travels, now and on resize.
  useEffect(() => {
    const track = trackRef.current;
    if (!pinned || !track) return;
    track.scrollLeft = 0;
    const measure = () => {
      const last = track.lastElementChild as HTMLElement | null;
      if (!last) return;
      const padEnd = parseFloat(getComputedStyle(track).paddingRight);
      distance.set(
        Math.max(
          0,
          last.offsetLeft + last.offsetWidth + padEnd - track.clientWidth
        )
      );
      shift.set(x.get());
      progress.set(scrollYProgress.get());
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [pinned, count, distance, shift, progress, scrollYProgress, x]);

  // Pinned: a sideways wheel or trackpad swipe over the cards moves the
  // track, by scrolling the page the matching distance, never past either
  // end. Short of the pinned stretch (arriving at /#work stops above it), a
  // forward swipe first eases the chapter into place; a backward one there,
  // or a forward one past the end, is left to the browser.
  useEffect(() => {
    const track = trackRef.current;
    if (!pinned || !track) return;
    const onWheel = (event: WheelEvent) => {
      const across = sideways(event);
      const range = pinnedRange(wrapperRef.current, distance.get());
      if (!across || !range) return;
      const y = window.scrollY;
      if (
        (y < range.top - 1 && across < 0) ||
        (y > range.bottom + 1 && across > 0)
      )
        return;
      // Handled: also keeps the browser from taking it as Back or Forward.
      if (nudgePage(across * range.perPx, range.top, range.bottom)) {
        event.preventDefault();
      }
    };
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, [pinned, distance]);

  // Native: follow the row's own scroll.
  useEffect(() => {
    const track = trackRef.current;
    if (pinned || !track) return;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      shift.set(-track.scrollLeft);
      progress.set(max > 0 ? track.scrollLeft / max : 0);
      setIndex(nearestCard(track));
      setAtStart(track.scrollLeft <= 1);
      setAtEnd(track.scrollLeft >= max - 1);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pinned, shift, progress]);

  /** Native: scroll the row so card `i` starts at the inset. */
  const showCard = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: cardLeft(track, i),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const onFocus = (event: React.FocusEvent) => {
    const target = event.target as HTMLElement;
    // Keyboard focus only: a click is about to navigate anyway.
    if (!target.matches(":focus-visible")) return;
    const card = target.closest<HTMLElement>("[data-card]");
    const track = trackRef.current;
    const wrapper = wrapperRef.current;
    if (!card || !track || !wrapper) return;
    const i = Array.prototype.indexOf.call(track.children, card);
    if (!pinned) {
      showCard(i);
      return;
    }
    // How far the track moves to show the card, as a page position.
    const d = distance.get();
    const range = pinnedRange(wrapper, d);
    if (range) scrollPageTo(range.top + cardLeft(track, i, d) * range.perPx);
  };

  /** Where the drag started: the row's scrollLeft, or (pinned) the page's scrollY. */
  const dragFrom = useRef(0);
  const drag = useDrag(
    trackRef,
    pinned
      ? {
          // Pinned: drag the track by scrolling the page, 1:1 with the
          // pointer, within the pinned stretch (or from wherever it started,
          // if short of it, so nothing jumps).
          start: () => {
            dragFrom.current = window.scrollY;
          },
          move: (_, dx) => {
            const range = pinnedRange(wrapperRef.current, distance.get());
            if (!range) return;
            const from = dragFrom.current;
            const top = from - dx * range.perPx;
            const min = Math.min(from, range.top);
            const max = Math.max(from, range.bottom);
            scrollPageTo(Math.min(max, Math.max(min, top)), { instant: true });
          },
          end: () => {},
        }
      : {
          start: (track) => {
            dragFrom.current = track.scrollLeft;
          },
          move: (track, dx) => {
            track.scrollLeft = dragFrom.current - dx;
          },
          // Settle on the next card the way it was dragged.
          end: (track, dx) => showCard(cardToward(track, -dx)),
        }
  );

  return (
    <CarouselContext.Provider
      value={{ shift, parallax: !reduceMotion, track: trackRef }}
    >
      <div
        ref={wrapperRef}
        className="relative"
        style={pinned ? { height: `${count * SCROLL_PER_CARD}svh` } : undefined}
      >
        <div
          className={cn(
            pinned &&
              "sticky top-0 flex h-svh flex-col justify-center overflow-clip pt-[var(--nav-height)]"
          )}
        >
          {header}

          <motion.ul
            ref={trackRef}
            aria-label={label}
            style={{ x: pinned ? x : 0 }}
            data-lenis-prevent-horizontal=""
            onFocus={onFocus}
            {...drag}
            className={cn(
              // --inset lines the first card up with the heading.
              "relative mt-10 flex gap-4 px-[var(--inset)] [--inset:1.25rem] data-[dragging]:cursor-grabbing data-[dragging]:select-none md:mt-12 md:gap-6 md:[--inset:max(2rem,calc((100%-80rem)/2+2rem))]",
              !pinned &&
                "snap-x snap-mandatory scroll-px-[var(--inset)] [scrollbar-width:none] overflow-x-auto overscroll-x-contain data-[dragging]:snap-none [&::-webkit-scrollbar]:hidden"
            )}
          >
            {children}
          </motion.ul>

          <div className="mx-auto mt-8 flex w-full max-w-7xl items-center gap-5 px-5 md:mt-10 md:gap-6 md:px-8">
            <div
              aria-hidden="true"
              className="bg-hairline relative h-px flex-1 overflow-hidden"
            >
              <motion.div
                style={{ scaleX: progress }}
                className="bg-accent absolute inset-0 origin-left"
              />
            </div>
            {!pinned && (
              <div className="flex gap-2">
                <StepButton
                  label="Previous project"
                  disabled={atStart}
                  onClick={() => showCard(Math.max(0, index - 1))}
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </StepButton>
                <StepButton
                  label="Next project"
                  disabled={atEnd}
                  onClick={() => showCard(Math.min(count - 1, index + 1))}
                >
                  <ArrowRight aria-hidden="true" className="size-4" />
                </StepButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </CarouselContext.Provider>
  );
}

/**
 * A card's picture layer. Inside ProjectCarousel it drifts against the
 * card's movement, so it moves slower than the card; it is 20% wider than
 * the frame, which clips it, so no edge ever shows. Elsewhere (the /projects
 * grid), and under reduced motion, it holds still.
 */
export function CardMedia({ children }: { children: React.ReactNode }) {
  const carousel = useContext(CarouselContext);
  if (!carousel) return <div className="absolute inset-0">{children}</div>;
  return <ParallaxLayer carousel={carousel}>{children}</ParallaxLayer>;
}

function ParallaxLayer({
  carousel,
  children,
}: {
  carousel: CarouselState;
  children: React.ReactNode;
}) {
  const { shift, parallax, track } = carousel;
  const ref = useRef<HTMLDivElement>(null);
  /** The card's centre less the row's centre, with the track at rest. */
  const offset = useMotionValue(0);
  const x = useTransform([offset, shift], ([o, s]: number[]) =>
    parallax ? -(o + s) * PARALLAX : 0
  );

  useEffect(() => {
    const row = track.current;
    const card = ref.current?.closest<HTMLElement>("[data-card]");
    if (!parallax || !row || !card) return;
    const measure = () =>
      offset.set(card.offsetLeft + card.offsetWidth / 2 - row.clientWidth / 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => observer.disconnect();
  }, [parallax, track, offset]);

  return (
    <motion.div
      ref={ref}
      style={{ x }}
      className="absolute inset-y-0 -right-[10%] -left-[10%]"
    >
      {children}
    </motion.div>
  );
}

function StepButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      // aria-disabled, not disabled: the button stays in the tab order and
      // keeps focus when the row reaches its end.
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      className="border-hairline text-text hover:border-accent hover:text-accent aria-disabled:hover:border-hairline aria-disabled:hover:text-text ease-expo flex size-11 items-center justify-center rounded-full border transition-colors duration-200 aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
    >
      {children}
    </button>
  );
}

type DragHandlers = {
  /** The mouse went down on the track. */
  start: (track: HTMLUListElement) => void;
  /** It has moved `dx` px across since (past a 6px dead zone). */
  move: (track: HTMLUListElement, dx: number) => void;
  /** It let go after a drag of `dx` px. */
  end: (track: HTMLUListElement, dx: number) => void;
};

/**
 * Mouse drag on the track (touch and pens swipe natively). The handlers say
 * what a drag moves: the row's scroll, or (pinned) the page's. While
 * dragging, data-dragging is set (snapping off, a grabbing cursor). A drag
 * never ends in a click, so letting go over a link doesn't follow it.
 */
function useDrag(
  trackRef: React.RefObject<HTMLUListElement | null>,
  { start, move, end }: DragHandlers
) {
  const state = useRef<{ x: number; dx: number; moved: boolean } | null>(null);
  const swallowClick = useRef(false);

  const finish = () => {
    const track = trackRef.current;
    const drag = state.current;
    state.current = null;
    if (!track || !drag?.moved) return;
    swallowClick.current = true;
    delete track.dataset.dragging;
    end(track, drag.dx);
  };

  return {
    onPointerDown: (event: React.PointerEvent<HTMLUListElement>) => {
      swallowClick.current = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      state.current = { x: event.clientX, dx: 0, moved: false };
      start(event.currentTarget);
    },
    onPointerMove: (event: React.PointerEvent<HTMLUListElement>) => {
      const drag = state.current;
      if (!drag) return;
      drag.dx = event.clientX - drag.x;
      const track = event.currentTarget;
      if (!drag.moved) {
        if (Math.abs(drag.dx) < 6) return;
        drag.moved = true;
        track.setPointerCapture(event.pointerId);
        track.dataset.dragging = "";
      }
      move(track, drag.dx);
    },
    onPointerUp: finish,
    onPointerCancel: finish,
    onClickCapture: (event: React.MouseEvent) => {
      if (!swallowClick.current) return;
      swallowClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    // Links and images would start a native drag-and-drop instead.
    onDragStartCapture: (event: React.DragEvent) => event.preventDefault(),
  };
}

/**
 * Pinned: the stretch of page scroll (top to bottom) over which the track
 * travels its `distance`, and the page px per px of track. Null until
 * measured.
 */
function pinnedRange(wrapper: HTMLElement | null, distance: number) {
  if (!wrapper || distance <= 0) return null;
  const top = wrapper.getBoundingClientRect().top + window.scrollY;
  const length = wrapper.offsetHeight - window.innerHeight;
  if (length <= 0) return null;
  return { top, bottom: top + length, perPx: length / distance };
}

/**
 * A wheel event's sideways distance in px, as Lenis measures it; 0 when it
 * is mostly vertical. Shift+wheel is sideways, however it's reported.
 */
function sideways(event: WheelEvent) {
  if (event.ctrlKey) return 0; // a pinch, which zooms
  const unit =
    event.deltaMode === 1
      ? 100 / 6
      : event.deltaMode === 2
        ? window.innerWidth
        : 1;
  const dx = event.deltaX * unit;
  const dy = event.deltaY * unit;
  if (Math.abs(dx) > Math.abs(dy)) return dx;
  return event.shiftKey ? dy : 0;
}

/**
 * How far the track moves to show card `i` at the inset, within `max`: the
 * native row's scroll range, or the pinned track's travel.
 */
function cardLeft(
  track: HTMLElement,
  i: number,
  max = track.scrollWidth - track.clientWidth
) {
  const card = track.children[i] as HTMLElement | undefined;
  if (!card) return 0;
  const padStart = parseFloat(getComputedStyle(track).paddingLeft);
  return Math.max(0, Math.min(card.offsetLeft - padStart, max));
}

/**
 * Where a native drag settles: once the row has moved DRAG_COMMIT px, the
 * next card in that direction (`moved` > 0: further along); otherwise the
 * nearest, so a nudge springs back.
 */
function cardToward(track: HTMLElement, moved: number) {
  if (Math.abs(moved) < DRAG_COMMIT) return nearestCard(track);
  const at = track.scrollLeft;
  const last = track.children.length - 1;
  if (moved > 0) {
    for (let i = 0; i <= last; i++) if (cardLeft(track, i) > at + 1) return i;
    return last;
  }
  for (let i = last; i >= 0; i--) if (cardLeft(track, i) < at - 1) return i;
  return 0;
}

/** The card the native row is showing at its inset. */
function nearestCard(track: HTMLElement) {
  let best = 0;
  for (let i = 1; i < track.children.length; i++) {
    if (
      Math.abs(cardLeft(track, i) - track.scrollLeft) <=
      Math.abs(cardLeft(track, best) - track.scrollLeft)
    ) {
      best = i;
    }
  }
  return best;
}

function useMatches(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return matches;
}
