/**
 * A plain <a> for links that leave the app: other sites (new tab, announced to
 * screen readers), mailto: and files in public/ such as the résumé PDF, which
 * next/link would try to route.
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
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={className}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
