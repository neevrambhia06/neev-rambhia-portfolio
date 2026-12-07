import { formatPostDate, type PostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";

/** "7 Dec 2026   4 min read", in mono: on post cards and the post header. */
export function PostDateline({
  post,
  className,
}: {
  post: Pick<PostMeta, "date" | "readingTime">;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-label text-text-muted flex flex-wrap gap-x-4 font-mono",
        className
      )}
    >
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span>{post.readingTime} min read</span>
    </p>
  );
}
