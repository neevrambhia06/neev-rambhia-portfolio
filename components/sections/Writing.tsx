import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { chip } from "@/components/ui/Badge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PostDateline } from "@/components/blog/PostDateline";
import { stretchedLink } from "@/components/ui/TextLink";
import { getAllPosts } from "@/lib/blog";
import { cn } from "@/lib/utils";

/**
 * Chapter 07: the three latest posts as cards, and a link to the rest.
 * Renders nothing until a post is published; the nav, menu and footer
 * leave the chapter out the same way (lib/chapters "with-posts").
 */
export function Writing() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="writing" className="bg-bg relative w-full py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <Eyebrow chapter="writing" />
            <h2 className="mt-5">notes from the build</h2>
          </div>
          <Link
            href="/blog"
            className="text-label text-text hover:text-accent ease-expo inline-flex min-h-11 items-center gap-1.5 font-mono transition-colors duration-200"
          >
            all writing
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <ul
          role="list"
          className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3"
        >
          {posts.map((post) => (
            <li
              key={post.slug}
              className="group bg-surface border-hairline relative flex flex-col rounded-3xl border p-6 md:p-7"
            >
              <PostDateline post={post} />
              <h3 className="font-heading text-h3 mt-6 font-semibold">
                <Link
                  href={`/blog/${post.slug}`}
                  className={cn(
                    stretchedLink,
                    "decoration-accent decoration-2 underline-offset-[0.2em] group-hover:underline after:rounded-3xl"
                  )}
                >
                  {post.title}
                </Link>
              </h3>
              <p className="text-text-muted mt-3 line-clamp-3">
                {post.summary}
              </p>
              {post.tags.length > 0 && (
                <ul
                  role="list"
                  aria-label="Tags"
                  className="mt-auto flex flex-wrap gap-2 pt-6"
                >
                  {post.tags.map((tag) => (
                    <li key={tag} className={chip}>
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
