/**
 * The home page's chapters, 00–09, in page order. The single source for the
 * nav counter, the menu, the footer's page links and every chapter eyebrow.
 * Each `id` is the id of the chapter's element on the home page.
 */
export type Chapter = {
  /** Element id on the home page, and the `/#id` anchor. */
  id: string;
  /** 0–9. */
  number: number;
  /** Lowercase name shown after the counter: "03 / 09 selected work". */
  title: string;
};

export const chapters = [
  { id: "intro", number: 0, title: "intro" },
  { id: "hero", number: 1, title: "hello" },
  { id: "dossier", number: 2, title: "dossier" },
  { id: "work", number: 3, title: "selected work" },
  { id: "numbers", number: 4, title: "by the numbers" },
  { id: "journey", number: 5, title: "journey" },
  { id: "toolkit", number: 6, title: "toolkit" },
  { id: "writing", number: 7, title: "writing" },
  { id: "contact", number: 8, title: "contact" },
  { id: "footer", number: 9, title: "sign-off" },
] as const satisfies readonly Chapter[];

export type ChapterId = (typeof chapters)[number]["id"];

/** Chapter 00 is the top of the page: "back to top" and the wordmark go there. */
export const firstChapter = chapters[0];

/** The number after the slash: "/ 09". */
export const lastChapterNumber = chapters[chapters.length - 1].number;

export function getChapter(id: ChapterId): Chapter {
  return chapters.find((chapter) => chapter.id === id)!;
}

/** 3 → "03". */
export const padChapter = (n: number) => String(n).padStart(2, "0");

/** Where a chapter lives: "/#work", or "/" for chapter 00. */
export const chapterHref = (id: ChapterId) =>
  id === firstChapter.id ? "/" : `/#${id}`;
