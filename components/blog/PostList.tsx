"use client";

import Link from "next/link";
import { useState } from "react";
import { stretchedLink } from "@/components/ui/TextLink";
import type { PostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";

export type PostListItem = PostMeta & {
  /** "7 Dec 2026", formatted on the server. */
  dateLabel: string;
};

const filterChip =
  "ease-expo inline-flex min-h-11 items-center rounded-full border px-[1em] font-mono text-[0.8125rem] transition-colors duration-200";

/**
 * The /blog list: tag chips that filter it, then one row per post (date,
 * title, summary, reading time). Rendered on the server too, so every post
 * is in the HTML; filtering only hides rows.
 */
export function PostList({ posts }: { posts: PostListItem[] }) {
  const [tag, setTag] = useState<string | null>(null);
  const tags = [...new Set(posts.flatMap((post) => post.tags))].sort();
  const shown = tag ? posts.filter((post) => post.tags.includes(tag)) : posts;

  return (
    <>
      {tags.length > 0 && (
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="mt-10 flex flex-wrap gap-2"
        >
          {[null, ...tags].map((option) => {
            const selected = option === tag;
            return (
              <button
                key={option ?? "all"}
                type="button"
                aria-pressed={selected}
                onClick={() => setTag(selected ? null : option)}
                className={cn(
                  filterChip,
                  selected
                    ? "border-accent text-accent"
                    : "border-hairline text-text-muted hover:text-text"
                )}
              >
                {option ?? "all"}
              </button>
            );
          })}
        </div>
      )}

      <p
        aria-live="polite"
        className="text-label text-text-muted mt-8 font-mono"
      >
        {shown.length} {shown.length === 1 ? "post" : "posts"}
        {tag && ` tagged ${tag}`}
      </p>

      <ul role="list" className="border-hairline mt-4 border-t">
        {shown.map((post) => (
          <li
            key={post.slug}
            className="group border-hairline relative grid gap-x-8 gap-y-2 border-b py-8 md:grid-cols-[8rem_minmax(0,1fr)_auto] md:items-baseline md:py-10"
          >
            <time
              dateTime={post.date}
              className="text-label text-text-muted font-mono"
            >
              {post.dateLabel}
            </time>
            <div className="min-w-0">
              <h2 className="font-heading text-h3 font-semibold">
                {/* The row has no side padding: the layer reaches past the
                    text, so the focus ring clears it. */}
                <Link
                  href={`/blog/${post.slug}`}
                  className={cn(
                    stretchedLink,
                    "decoration-accent decoration-2 underline-offset-[0.2em] group-hover:underline after:-inset-x-3 after:rounded-2xl"
                  )}
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-text-muted mt-3 max-w-[40rem]">
                {post.summary}
              </p>
            </div>
            <p className="text-label text-text-muted font-mono">
              {post.readingTime} min read
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
