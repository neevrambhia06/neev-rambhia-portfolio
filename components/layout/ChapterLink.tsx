"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ChapterId, chapterHref } from "@/lib/chapters";
import { scrollToChapter } from "@/components/providers/SmoothScrollProvider";

type ChapterLinkProps = Omit<
  React.ComponentPropsWithRef<typeof Link>,
  "href"
> & {
  chapter: ChapterId;
};

/**
 * A real link to a home-page chapter ("/#work"). On the home page a plain
 * click scrolls there with Lenis instead; elsewhere it navigates. Modified
 * clicks (new tab, new window) keep the browser's default; a plain click from
 * another page finishes in useHashChapterFocus. Run any `onClick`
 * work that must finish before the scroll (closing the menu) synchronously.
 */
export function ChapterLink({ chapter, onClick, ...props }: ChapterLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      {...props}
      href={chapterHref(chapter)}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        if (pathname !== "/") return; // useHashChapterFocus takes it from here.
        event.preventDefault();
        scrollToChapter(chapter);
      }}
    />
  );
}
