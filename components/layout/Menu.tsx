"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useIsPresent,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import { profile } from "@/content/profile";
import {
  type ChapterId,
  type EnabledChapter,
  padChapter,
} from "@/lib/chapters";
import { coverScreen } from "@/lib/cover";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { PlainLink } from "@/components/ui/PlainLink";
import { eyebrowLabel } from "@/components/ui/styles";
import { ChapterLink } from "@/components/layout/ChapterLink";
import { Wordmark } from "@/components/layout/Wordmark";

export const MENU_ID = "site-menu";

const FOCUSABLE =
  'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])';

// The curtain drops from the top and lifts back up.
const closed = "inset(0% 0% 100% 0%)";
const open = "inset(0% 0% 0% 0%)";
const curtain: Transition = { duration: 0.7, ease };
const curtainOut: Transition = { duration: 0.5, ease: [0.7, 0, 0.84, 0] };

type MenuProps = {
  /** The chapters to list, from Nav. */
  chapters: readonly EnabledChapter[];
  /** The chapter on screen, marked as the current location. */
  activeChapter: ChapterId | null;
  /**
   * Close. `returnFocus`: back to the Menu button (Escape, Close); false when
   * a link is taking the visitor somewhere and moves focus itself.
   */
  onClose: (returnFocus: boolean) => void;
};

const quietLink =
  "text-text-muted hover:text-text ease-expo inline-flex min-h-11 items-center font-mono text-[0.8125rem] transition-colors duration-200";

/**
 * Full-screen chapter menu: a modal dialog with focus held inside. Rendered
 * by Nav inside AnimatePresence; Nav owns the scroll lock and focus return.
 */
export function Menu({ chapters, activeChapter, onClose }: MenuProps) {
  const onNavigate = () => onClose(false);
  const reduceMotion = useReducedMotion();
  const isPresent = useIsPresent();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  // The curtain is all the way down: the page underneath is hidden.
  const [down, setDown] = useState(false);

  // Hold the screen covered (the petals pause) from then until the curtain
  // starts to lift, or the menu goes.
  useEffect(
    () => (down && isPresent ? coverScreen() : undefined),
    [down, isPresent]
  );

  useEffect(() => {
    firstLinkRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!isPresent) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose(true);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      // Hold focus inside: wrap from the last element to the first and back.
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const inside = panelRef.current.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) {
        event.preventDefault();
        last?.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !inside)
      ) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isPresent, onClose]);

  return (
    <motion.div
      ref={panelRef}
      id={MENU_ID}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      // Leaving: out of the tab order and the accessibility tree at once.
      inert={!isPresent}
      initial={reduceMotion ? { opacity: 0 } : { clipPath: closed }}
      animate={reduceMotion ? { opacity: 1 } : { clipPath: open }}
      exit={
        reduceMotion
          ? { opacity: 0 }
          : { clipPath: closed, transition: curtainOut }
      }
      transition={reduceMotion ? { duration: 0.15 } : curtain}
      onAnimationComplete={() => {
        if (isPresent) setDown(true);
      }}
      className="bg-bg grain fixed inset-0 z-50 flex flex-col"
    >
      <div className="flex h-(--nav-height) shrink-0 items-center justify-between gap-4 px-5 md:px-8">
        <Wordmark onNavigate={onNavigate} />
        <Button variant="primary" magnetic onClick={() => onClose(true)}>
          Close
        </Button>
      </div>

      {/* Scrolls on short screens; Lenis leaves it to the browser. */}
      <nav
        aria-label="Chapters"
        data-lenis-prevent
        className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 py-[min(4svh,2.5rem)] md:px-8"
      >
        <ol className="group/list my-auto flex flex-col">
          {chapters.map((chapter, index) => {
            const current = chapter.id === activeChapter;
            return (
              <li
                key={chapter.id}
                // The mask for the rise-in, padded so it doesn't clip the
                // 2px focus outline (offset 2px); the margin undoes the padding.
                className="-m-1 overflow-hidden p-1"
              >
                <motion.div
                  initial={reduceMotion ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.7,
                    ease,
                    delay: 0.25 + index * 0.035,
                  }}
                >
                  <ChapterLink
                    ref={index === 0 ? firstLinkRef : undefined}
                    chapter={chapter.id}
                    onClick={onNavigate}
                    aria-current={current ? "location" : undefined}
                    className={cn(
                      "flex min-h-11 w-fit items-baseline gap-4 py-1 md:gap-6",
                      // Hovering the list dims every other chapter.
                      "group-hover/list:text-text-muted hover:text-text! ease-expo text-text transition-colors duration-200"
                    )}
                  >
                    <span className={cn(eyebrowLabel, "w-[2.5ch] shrink-0")}>
                      {padChapter(chapter.number)}
                    </span>
                    {/* "03 selected work", not "03selected work". */}{" "}
                    <span className="font-heading text-[clamp(1.75rem,1rem+2.4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
                      {chapter.title}
                    </span>
                    {current && (
                      <span
                        aria-hidden="true"
                        className="bg-accent size-2 shrink-0 self-center rounded-full"
                      />
                    )}
                  </ChapterLink>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="border-hairline mx-5 flex shrink-0 flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t py-4 md:mx-8">
        <PlainLink href={`mailto:${profile.links.email}`} className={quietLink}>
          {profile.links.email}
        </PlainLink>
        <ul className="flex flex-wrap gap-x-6">
          {[
            { label: "github", href: profile.links.github },
            { label: "linkedin", href: profile.links.linkedin },
            { label: "resume", href: profile.links.resume },
          ].map((link) => (
            <li key={link.label}>
              <PlainLink href={link.href} className={quietLink}>
                {link.label}
              </PlainLink>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
