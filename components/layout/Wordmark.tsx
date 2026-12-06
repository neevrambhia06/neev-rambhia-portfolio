"use client";

import { firstChapter } from "@/lib/chapters";
import { profile } from "@/content/profile";
import { ChapterLink } from "@/components/layout/ChapterLink";

/** "neev rambhia", linking to the top of the home page. */
export function Wordmark({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ChapterLink
      chapter={firstChapter.id}
      onClick={onNavigate}
      className="font-heading text-text hover:text-accent ease-expo inline-flex min-h-11 shrink-0 items-center text-[1.125rem] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap transition-colors duration-200"
    >
      {profile.name.toLowerCase()}
    </ChapterLink>
  );
}
