/**
 * The home page's chapters, 00–09, in page order. The single source for the
 * nav counter, the menu, the footer's page links and every chapter eyebrow.
 * Each `id` is the id of the chapter's element on the home page. Numbers are
 * fixed: a disabled chapter keeps its number, and the total stays "/ 09".
 */
export type Chapter = {
  /** Element id on the home page, and the `/#id` anchor. */
  id: string;
  /** 0–9. */
  number: number;
  /** Lowercase name shown after the counter: "03 / 09 selected work". */
  title: string;
  /**
   * False while the chapter has no section on the home page: it is left out
   * of the nav counter, the menu and the footer, so nothing links to it.
   * "with-posts": shown only while content/blog has a published post.
   */
  enabled: boolean | "with-posts";
  /** Anchors from before the chapters ("/#projects"), redirected here. */
  aliases?: readonly string[];
};

export const chapters = [
  { id: "intro", number: 0, title: "intro", enabled: true },
  { id: "hero", number: 1, title: "hello", enabled: true },
  {
    id: "dossier",
    number: 2,
    title: "dossier",
    enabled: true,
    aliases: ["about"],
  },
  {
    id: "work",
    number: 3,
    title: "selected work",
    enabled: true,
    aliases: ["projects"],
  },
  {
    id: "numbers",
    number: 4,
    title: "by the numbers",
    enabled: true,
    aliases: ["github"],
  },
  {
    id: "journey",
    number: 5,
    title: "journey",
    enabled: true,
    aliases: ["experience"],
  },
  {
    id: "toolkit",
    number: 6,
    title: "toolkit",
    enabled: true,
    aliases: ["tech-stack"],
  },
  { id: "writing", number: 7, title: "writing", enabled: "with-posts" },
  { id: "contact", number: 8, title: "contact", enabled: true },
  { id: "footer", number: 9, title: "sign-off", enabled: true },
] as const satisfies readonly Chapter[];

type ChapterEntry = (typeof chapters)[number];
export type EnabledChapter = Exclude<ChapterEntry, { enabled: false }>;

export type ChapterId = ChapterEntry["id"];
/** Only these can be linked to; flipping `enabled` widens it. */
export type EnabledChapterId = EnabledChapter["id"];

/**
 * The chapters to show and link to: the counter, the menu, the footer.
 * `hasPosts` comes from lib/blog (server only), so client components get
 * this list as a prop from the root layout.
 */
export const enabledChapters = (hasPosts: boolean) =>
  chapters.filter(
    (chapter): chapter is EnabledChapter =>
      chapter.enabled === true || (chapter.enabled === "with-posts" && hasPosts)
  );

export const isChapterId = (id: string): id is ChapterId =>
  chapters.some((chapter) => chapter.id === id);

/** The chapter an old anchor ("projects") now lives at ("work"), if any. */
export const chapterForAlias = (alias: string): ChapterId | undefined =>
  chapters.find(
    (chapter) =>
      "aliases" in chapter &&
      (chapter.aliases as readonly string[]).includes(alias)
  )?.id;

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
