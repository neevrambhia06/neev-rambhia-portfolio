"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/content/profile";
import {
  type ChapterId,
  type EnabledChapter,
  getChapter,
} from "@/lib/chapters";
import { duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Menu, MENU_ID } from "@/components/layout/Menu";
import { Wordmark } from "@/components/layout/Wordmark";
import {
  lockScroll,
  useChapterHash,
} from "@/components/providers/SmoothScrollProvider";

/**
 * The home-page chapter whose element crosses the middle of the viewport.
 * Keeps the last one while a section between chapters passes; null on other
 * pages.
 */
function useActiveChapter(
  pathname: string,
  chapters: readonly EnabledChapter[]
) {
  const [active, setActive] = useState<ChapterId | null>(null);

  useEffect(() => {
    const elements =
      pathname === "/"
        ? chapters.flatMap((chapter) => {
            const element = document.getElementById(chapter.id);
            return element ? [element] : [];
          })
        : [];
    if (elements.length === 0) {
      setActive(null);
      return;
    }
    // A zero-height band across the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id as ChapterId);
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname, chapters]);

  return active;
}

export function Nav({
  chapters,
}: {
  /** The chapters to show, from the root layout (enabledChapters). */
  chapters: readonly EnabledChapter[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const activeChapter = useActiveChapter(pathname, chapters);
  useChapterHash(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const releaseScroll = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); // A page loaded mid-scroll starts in the right state.
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Never leave the page locked if the nav unmounts with the menu open.
  useEffect(() => () => releaseScroll.current?.(), []);

  const openMenu = () => {
    releaseScroll.current ??= lockScroll();
    setMenuOpen(true);
  };

  // Release scrolling synchronously: a menu link scrolls straight after this,
  // and Lenis's start() would cancel a scroll begun before it.
  const closeMenu = useCallback((returnFocus: boolean) => {
    releaseScroll.current?.();
    releaseScroll.current = null;
    setMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-(--nav-height)">
      {/* Backing: a Jet Black fade always, so the bar reads over bright
          content such as the hero glow; glass once the page has scrolled. */}
      <div
        aria-hidden="true"
        className="from-bg/85 via-bg/45 pointer-events-none absolute inset-x-0 top-0 h-[160%] bg-linear-to-b to-transparent"
      />
      {/* The recipe's top and side borders sit just outside the viewport;
          only its bottom hairline shows. */}
      <div
        aria-hidden="true"
        className={cn(
          "glass ease-expo pointer-events-none absolute -inset-x-px -top-px bottom-0 transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />

      <div className="relative grid h-full grid-cols-[1fr_auto] items-center gap-4 px-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
        <div>
          <Wordmark />
        </div>

        <ChapterLabel chapter={activeChapter} />

        <div className="flex items-center justify-end gap-2">
          {/* Hidden on the wrapper: a magnetic Button sits inside its own
              wrapper, which would otherwise keep a gap. */}
          <div className="hidden min-[22.5rem]:block">
            <Button
              href={profile.links.resume}
              variant="ghost"
              magnetic
              className="px-[1.25em] py-[0.625em]"
            >
              Resume
            </Button>
          </div>
          <Button
            ref={menuButtonRef}
            variant="primary"
            magnetic
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? MENU_ID : undefined}
            className="px-[1.25em] py-[0.625em]"
          >
            Menu
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <Menu
            chapters={chapters}
            activeChapter={activeChapter}
            onClose={closeMenu}
          />
        )}
      </AnimatePresence>
    </header>
  );
}

/**
 * The chapter in view, "● selected work", centred in the bar from md up.
 * Decorative: the chapter's own eyebrow and heading say the same to
 * assistive tech. The new chapter slides in from the direction of travel.
 */
function ChapterLabel({ chapter }: { chapter: ChapterId | null }) {
  const [previous, setPrevious] = useState(chapter);
  const [direction, setDirection] = useState(1);
  if (chapter !== previous) {
    if (chapter && previous)
      setDirection(
        getChapter(chapter).number > getChapter(previous).number ? 1 : -1
      );
    setPrevious(chapter);
  }

  return (
    <div
      aria-hidden="true"
      className="relative hidden h-6 min-w-[16rem] items-center justify-center overflow-hidden md:flex"
    >
      <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        {chapter && (
          <motion.div
            key={chapter}
            custom={direction}
            variants={{
              enter: (d: number) => ({ y: `${d * 100}%`, opacity: 0 }),
              center: { y: "0%", opacity: 1 },
              exit: (d: number) => ({ y: `${d * -100}%`, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: duration.base, ease }}
          >
            <Eyebrow chapter={chapter} active />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
