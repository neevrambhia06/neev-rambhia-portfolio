import { opensInNewTab } from "@/lib/utils";

/** Read after a link's text when it opens in a new tab. */
export function NewTabNote() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

/**
 * A plain <a> for links that leave the app: other sites and PDFs such as the
 * résumé (new tab, announced to screen readers), and mailto:, which next/link
 * would try to route.
 */
export function PlainLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const newTab = opensInNewTab(href);
  return (
    <a
      href={href}
      className={className}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
      {newTab && <NewTabNote />}
    </a>
  );
}
