import Link from "next/link";
import { cn } from "@/lib/utils";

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
