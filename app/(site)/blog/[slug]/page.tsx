import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { profile } from "@/content/profile";
import { mdxComponents, postImage } from "@/components/blog/mdx";
import { PostDateline } from "@/components/blog/PostDateline";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { chip } from "@/components/ui/Badge";
import { getAllPosts, getPost, type PostMeta } from "@/lib/blog";
import { jsonLdScript, pageMetadata, siteConfig } from "@/lib/metadata";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

/** Only published posts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${slug}`,
    type: "article",
  });
}

const sideLink =
  "text-label text-text-muted hover:text-text ease-expo inline-flex min-h-11 items-center gap-1.5 font-mono transition-colors duration-200";

/**
 * A post: back link, date and reading time, title, summary, tags, cover,
 * then the MDX body in a 42rem column at 1.125rem, and links to the
 * neighbouring posts. A progress bar tracks the article.
 */
export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Newest first: the previous post is older, the next is newer.
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  const previous = posts[index + 1];
  const next = posts[index - 1];

  const url = `${siteConfig.url}/blog/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url,
    mainEntityOfPage: url,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: profile.name, url: siteConfig.url },
    ...(post.cover && { image: `${siteConfig.url}${post.cover.src}` }),
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-bg pt-[calc(var(--nav-height)+2rem)] pb-24 outline-none md:pt-[calc(var(--nav-height)+4rem)] md:pb-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      <ReadingProgress className="mx-auto w-full max-w-[42rem] px-5 md:px-0">
        <header>
          <Link href="/blog" className={cn(sideLink, "-ml-1 px-1")}>
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            all writing
          </Link>
          <PostDateline post={post} className="mt-8" />
          <h1 className="text-h2 mt-4">{post.title}</h1>
          <p className="text-body-lg text-text-muted mt-5">{post.summary}</p>
          {post.tags.length > 0 && (
            <ul aria-label="Tags" className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li key={tag} className={chip}>
                  {tag}
                </li>
              ))}
            </ul>
          )}
          {post.cover && (
            <Image
              src={post.cover.src}
              alt={post.cover.alt}
              {...postImage}
              priority
              className="border-hairline mt-10 h-auto w-full rounded-xl border"
            />
          )}
        </header>

        {/* The body size: the base p rule and the wrapper both read these. */}
        <div className="text-body mt-12 [--leading-body:1.75] [--text-body:1.125rem] [&>*:first-child]:mt-0">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>
      </ReadingProgress>

      {(previous || next) && (
        <nav
          aria-label="More posts"
          className="border-hairline mx-auto mt-20 grid w-full max-w-[42rem] gap-8 border-t px-5 pt-10 sm:grid-cols-2 md:px-0"
        >
          {previous && <Neighbour post={previous} label="previous" />}
          {next && <Neighbour post={next} label="next" />}
        </nav>
      )}
    </main>
  );
}

function Neighbour({
  post,
  label,
}: {
  post: PostMeta;
  label: "previous" | "next";
}) {
  const Arrow = label === "previous" ? ArrowLeft : ArrowRight;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex flex-col gap-2",
        label === "next" && "sm:col-start-2 sm:items-end sm:text-right"
      )}
    >
      <span className="text-label text-text-muted inline-flex items-center gap-1.5 font-mono">
        <Arrow aria-hidden="true" className="size-3.5" />
        {label}
      </span>
      <span className="font-heading text-h3 decoration-accent decoration-2 underline-offset-[0.2em] group-hover:underline">
        {post.title}
      </span>
    </Link>
  );
}
