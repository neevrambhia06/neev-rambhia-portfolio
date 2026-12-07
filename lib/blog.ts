import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { enabledChapters } from "@/lib/chapters";

/**
 * Blog posts: MDX files in content/blog/<slug>.mdx, read at build time
 * (server only). Frontmatter:
 *
 *   title: "…"                 required
 *   date: 2026-12-07           required, ISO date
 *   summary: "…"               required, one or two sentences
 *   tags: [ai, notes]          optional, a list of words
 *   cover:                     optional, an image in public/
 *     src: /blog/<slug>.png
 *     alt: "…"
 *   draft: true                optional: left out of every list and route
 */

export type PostMeta = {
  slug: string;
  title: string;
  /** ISO date, "2026-12-07". */
  date: string;
  summary: string;
  tags: string[];
  cover?: { src: string; alt: string };
  /** Whole minutes, at least 1. */
  readingTime: number;
};

export type Post = PostMeta & {
  /** The MDX body, without the frontmatter. */
  content: string;
};

const blogDir = path.join(process.cwd(), "content", "blog");

/** Words per minute for the reading time. */
const wordsPerMinute = 225;

function fail(file: string, problem: string): never {
  throw new Error(`content/blog/${file}: ${problem}`);
}

type Parsed = { meta: PostMeta; content: string; draft: boolean };

function parse(file: string): Parsed {
  const { data, content } = matter(
    readFileSync(path.join(blogDir, file), "utf8")
  );
  const { title, date, summary, tags = [], cover, draft } = data;

  if (typeof title !== "string" || !title) fail(file, "needs a title");
  if (typeof summary !== "string" || !summary) fail(file, "needs a summary");
  // YAML reads an unquoted 2026-12-07 as a Date at UTC midnight. A date
  // with a time or offset could fall on the wrong day, so only days pass.
  const day =
    date instanceof Date && date.toISOString().endsWith("T00:00:00.000Z")
      ? date.toISOString().slice(0, 10)
      : typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
        ? date
        : fail(file, "needs a date as YYYY-MM-DD, e.g. 2026-12-07");
  if (!Array.isArray(tags) || !tags.every((t) => typeof t === "string"))
    fail(file, "tags must be a list of words");
  if (
    cover !== undefined &&
    (typeof cover?.src !== "string" || typeof cover?.alt !== "string")
  )
    fail(file, "cover needs src and alt");

  const words = content.split(/\s+/).filter(Boolean).length;

  return {
    meta: {
      slug: file.replace(/\.mdx$/, ""),
      title,
      date: day,
      summary,
      tags,
      cover,
      readingTime: Math.max(1, Math.round(words / wordsPerMinute)),
    },
    content,
    draft: draft === true,
  };
}

/** Every published post, newest first. Read once per render. */
const readPublished = cache((): Parsed[] => {
  let files: string[];
  try {
    files = readdirSync(blogDir).filter((file) => file.endsWith(".mdx"));
  } catch {
    return [];
  }
  return files
    .map(parse)
    .filter((post) => !post.draft)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
});

/** Published posts, newest first, without their bodies. */
export function getAllPosts(): PostMeta[] {
  return readPublished().map((post) => post.meta);
}

/** A published post by slug; undefined for drafts and unknown slugs. */
export function getPost(slug: string): Post | undefined {
  const post = readPublished().find((p) => p.meta.slug === slug);
  return post && { ...post.meta, content: post.content };
}

/** Whether chapter 07 and the blog links show. */
export const hasPosts = () => readPublished().length > 0;

/** The chapters to show and link to, with writing only while there are posts. */
export const visibleChapters = () => enabledChapters(hasPosts());

/** "2026-12-07" → "7 Dec 2026", read as a calendar day (no time zone shift). */
export const formatPostDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
