import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "accent";

type CommonProps = {
  /** primary: Soft White fill. ghost: hairline outline. accent: Flame Orange fill. */
  variant?: Variant;
  /** Pull toward the pointer. Accepted now so call sites can opt in; wired in R2. */
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
};

type LinkButtonProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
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

/** Site-relative paths go through next/link; anything else is a plain anchor. */
const isInternal = (href: string) =>
  href.startsWith("/") && !href.startsWith("//");

/** A button, or a link styled as one when `href` is set. */
export function Button({
  variant = "primary",
  magnetic,
  className,
  ...props
}: ButtonProps) {
  const shared = {
    className: cn(base, variants[variant], className),
    "data-magnetic": magnetic ? "" : undefined,
  };
  if (props.href === undefined) {
    return <button {...shared} {...props} type={props.type ?? "button"} />;
  }
  return isInternal(props.href) ? (
    <Link {...shared} {...props} />
  ) : (
    <a {...shared} {...props} />
  );
}
