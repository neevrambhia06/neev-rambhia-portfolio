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
import { scrollPageTo } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

/** Pinned from lg (64rem), the same breakpoint as Tailwind's lg. */
const WIDE = "(min-width: 64rem)";

/** Page scroll per card while pinned, in svh. */
const SCROLL_PER_CARD = 80;

/** How much slower a card's picture moves than the card. */
const PARALLAX = 0.08;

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
 * slides the track left. Native (below lg, under reduced motion, before
 * hydration and without JS): a horizontal scroll-snap row that swipes,
 * drags with a mouse, and steps with prev/next buttons. Wheel scrolling over
 * it passes through to the page (data-lenis-prevent-wheel).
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
    setIndex(Math.round(latest * (count - 1)));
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
      setIndex(Math.round(scrollYProgress.get() * (count - 1)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [pinned, count, distance, shift, progress, scrollYProgress, x]);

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
    // The progress at which the card sits at the inset, as far as the
    // track can travel, turned into a page position.
    const d = distance.get();
    const p = d > 0 ? cardLeft(track, i, d) / d : 0;
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    scrollPageTo(wrapperTop + p * (wrapper.offsetHeight - window.innerHeight));
  };

  const drag = useDrag(trackRef, pinned, (track) =>
    showCard(nearestCard(track))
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
            data-lenis-prevent-wheel={pinned ? undefined : ""}
            onFocus={onFocus}
            {...(pinned ? {} : drag)}
            className={cn(
              // --inset lines the first card up with the heading.
              "relative mt-10 flex gap-4 px-[var(--inset)] [--inset:1.25rem] md:mt-12 md:gap-6 md:[--inset:max(2rem,calc((100%-80rem)/2+2rem))]",
              !pinned &&
                "snap-x snap-mandatory scroll-px-[var(--inset)] [scrollbar-width:none] overflow-x-auto overscroll-x-contain data-[dragging]:cursor-grabbing data-[dragging]:snap-none data-[dragging]:select-none [&::-webkit-scrollbar]:hidden"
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
            <p
              aria-hidden="true"
              className="text-label text-text-muted font-mono tabular-nums"
            >
              {pad(index + 1)} / {pad(count)}
            </p>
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

/**
 * Mouse drag for the native row (touch and pens swipe natively). Snapping is
 * off while dragging, then the row settles on the nearest card. A drag never
 * ends in a click, so letting go over a link doesn't follow it.
 */
function useDrag(
  trackRef: React.RefObject<HTMLUListElement | null>,
  pinned: boolean,
  settle: (track: HTMLUListElement) => void
) {
  const state = useRef<{ x: number; left: number; moved: boolean } | null>(
    null
  );
  const swallowClick = useRef(false);

  const end = () => {
    const track = trackRef.current;
    const drag = state.current;
    state.current = null;
    if (!track || !drag?.moved) return;
    swallowClick.current = true;
    delete track.dataset.dragging;
    settle(track);
  };

  return {
    onPointerDown: (event: React.PointerEvent<HTMLUListElement>) => {
      swallowClick.current = false;
      if (pinned || event.pointerType !== "mouse" || event.button !== 0) return;
      state.current = {
        x: event.clientX,
        left: event.currentTarget.scrollLeft,
        moved: false,
      };
    },
    onPointerMove: (event: React.PointerEvent<HTMLUListElement>) => {
      const drag = state.current;
      if (!drag) return;
      const dx = event.clientX - drag.x;
      const track = event.currentTarget;
      if (!drag.moved) {
        if (Math.abs(dx) < 6) return;
        drag.moved = true;
        track.setPointerCapture(event.pointerId);
        track.dataset.dragging = "";
      }
      track.scrollLeft = drag.left - dx;
    },
    onPointerUp: end,
    onPointerCancel: end,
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

const pad = (n: number) => String(n).padStart(2, "0");
