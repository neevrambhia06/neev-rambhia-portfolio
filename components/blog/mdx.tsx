import Image from "next/image";
import Link from "next/link";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import { PlainLink } from "@/components/ui/PlainLink";
import { cn } from "@/lib/utils";

const link =
  "text-text decoration-accent hover:text-accent ease-expo underline decoration-1 underline-offset-[0.2em] transition-colors duration-200 hover:decoration-2";

const H2 = (props: React.ComponentProps<"h2">) => (
  <h2
    {...props}
    className="font-heading mt-14 text-[clamp(1.5rem,1.25rem+0.75vw,2rem)] leading-tight font-bold"
  />
);

/** Post images (MDX and covers): the layout box until the file loads. */
export const postImage = {
  width: 1344,
  height: 756,
  sizes: "(min-width: 48rem) 42rem, 100vw",
} as const;

/**
 * How post bodies render: Outfit headings, Inter body (sized by the article
 * wrapper's --text-body), code on Jet Black surfaces. A post's own h1 becomes an h2: the
 * title is the page's h1. Images are local files in public/.
 */
export const mdxComponents: MDXRemoteProps["components"] = {
  h1: H2,
  h2: H2,
  h3: (props) => (
    <h3
      {...props}
      className="font-heading mt-10 text-[clamp(1.25rem,1.125rem+0.375vw,1.5rem)] leading-snug font-bold"
    />
  ),
  p: (props) => <p {...props} className="mt-6" />,
  a: ({ href = "", children }) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href} className={link}>
        {children}
      </Link>
    ) : (
      <PlainLink href={href} className={link}>
        {children}
      </PlainLink>
    ),
  ul: (props) => (
    <ul
      {...props}
      className="marker:text-text-muted mt-6 list-disc space-y-2 pl-6"
    />
  ),
  ol: (props) => (
    <ol
      {...props}
      className="marker:text-text-muted mt-6 list-decimal space-y-2 pl-6"
    />
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="border-text-muted text-text-muted mt-8 border-l-2 pl-6 [&>p:first-child]:mt-0"
    />
  ),
  strong: (props) => <strong {...props} className="font-semibold" />,
  hr: () => <hr className="border-hairline my-12" />,
  // Inline code. Code inside a block is reset by the pre below.
  code: ({ className, ...props }) => (
    <code
      {...props}
      className={cn(
        "bg-surface-2 rounded-md px-[0.35em] py-[0.15em] font-mono text-[0.875em]",
        className
      )}
    />
  ),
  // tabIndex: a block wider than the column scrolls, so keyboards reach it.
  pre: (props) => (
    <pre
      {...props}
      tabIndex={0}
      className="border-hairline bg-surface mt-8 overflow-x-auto rounded-xl border p-5 font-mono text-[0.875rem] leading-[1.7] [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em]"
    />
  ),
  img: ({ src, alt }) =>
    typeof src === "string" ? (
      <Image
        src={src}
        alt={alt ?? ""}
        {...postImage}
        className="border-hairline mt-8 h-auto w-full rounded-xl border"
      />
    ) : null,
};
