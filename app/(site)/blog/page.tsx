import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { PostList } from "@/components/blog/PostList";
import { formatPostDate, getAllPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Writing",
  description: `Notes by ${profile.name} on building AI/ML and full-stack products.`,
  path: "/blog",
});

/** Every published post, newest first, filterable by tag. */
export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-bg pt-[calc(var(--nav-height)+4rem)] pb-24 outline-none md:pt-[calc(var(--nav-height)+6rem)] md:pb-32"
    >
      <div className="mx-auto w-full max-w-5xl px-5 md:px-8">
        <h1>writing</h1>
        {posts.length === 0 ? (
          <p className="text-body-lg text-text-muted mt-4">
            Nothing published yet.
          </p>
        ) : (
          <PostList
            posts={posts.map((post) => ({
              ...post,
              dateLabel: formatPostDate(post.date),
            }))}
          />
        )}
      </div>
    </main>
  );
}
