import Link from "next/link";
import { cn, opensInNewTab } from "@/lib/utils";
import { Magnetic } from "@/components/ui/Magnetic";
import { NewTabNote } from "@/components/ui/PlainLink";

type Variant = "primary" | "ghost" | "accent";

type CommonProps = {
  /** primary: Soft White fill. ghost: hairline outline. accent: Flame Orange fill. */
  variant?: Variant;
  /** Pull up to 0.5rem toward a mouse pointer over it (components/ui/Magnetic). */
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
};

type LinkButtonProps = CommonProps &
  Omit<React.ComponentPropsWithRef<"a">, keyof CommonProps> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  Omit<React.ComponentPropsWithRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

// Padding and icon size are in em, so they scale with the label's font size.
// Every variant has a 1px border (transparent on filled ones) so all three
// are the same size. Jet Black text reads on both Soft White and Flame Orange.
const base =
  "inline-flex min-h-11 items-center justify-center gap-[0.5em] rounded-full border px-[1.5em] py-[0.875em] text-center text-button font-medium transition-colors duration-200 ease-expo disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1em] [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "border-transparent bg-text text-bg hover:bg-accent",
  ghost: "border-hairline text-text hover:border-accent hover:text-accent",
  accent: "border-transparent bg-accent text-bg hover:bg-text",
};

/** Button styles for a link component Button can't render (ChapterLink). */
export const buttonClasses = (
  variant: Variant = "primary",
  className?: string
) => cn(base, variants[variant], className);

/**
 * Site pages go through next/link. Other sites, mailto: and files in public/
 * such as the résumé PDF (next/link would try to route them) are plain
 * anchors; other sites and PDFs open in a new tab, as PlainLink does.
 */
const isPage = (href: string) =>
  href.startsWith("/") &&
  !href.startsWith("//") &&
  !/\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0]);

/** A button, or a link styled as one when `href` is set. */
export function Button({
  variant = "primary",
  magnetic,
  className,
  ...props
}: ButtonProps) {
  const classes = buttonClasses(variant, className);
  const element =
    props.href === undefined ? (
      <button className={classes} {...props} type={props.type ?? "button"} />
    ) : isPage(props.href) ? (
      <Link className={classes} {...props} />
    ) : props.target === undefined && opensInNewTab(props.href) ? (
      <a
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {props.children}
        <NewTabNote />
      </a>
    ) : (
      <a className={classes} {...props} />
    );
  return magnetic ? <Magnetic>{element}</Magnetic> : element;
}
