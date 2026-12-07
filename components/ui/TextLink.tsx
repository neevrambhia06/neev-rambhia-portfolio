import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * A link stretched over its positioned card or row (an ::after layer), with
 * the focus ring drawn on that layer. Add `after:rounded-*` to match the card.
 */
export const stretchedLink =
  "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-accent";

type TextLinkProps = {
  href: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Flame Orange link, underlined on hover. */
export function TextLink({
  href,
  external = false,
  className,
  children,
}: TextLinkProps) {
  const styles = cn("text-accent transition-colors hover:underline", className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={styles}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}
