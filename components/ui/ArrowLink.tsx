import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type LabelLinkTone, labelLink } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

type Direction = "forward" | "back" | "out";

/**
 * On hover the link's arrow (an svg child) leans 2px the way the link goes:
 * on, back, or out of the site. Only where motion is welcome.
 */
const lean =
  "[&>svg]:ease-expo [&>svg]:transition-transform [&>svg]:duration-200";
export const arrowNudge: Record<Direction, string> = {
  forward: `${lean} motion-safe:hover:[&>svg]:translate-x-0.5`,
  back: `${lean} motion-safe:hover:[&>svg]:-translate-x-0.5`,
  out: `${lean} motion-safe:hover:[&>svg]:translate-x-0.5 motion-safe:hover:[&>svg]:-translate-y-0.5`,
};

/** The arrow beside a label link's text. */
export const arrowIcon = "size-3.5 shrink-0";

type ArrowLinkProps = Omit<React.ComponentProps<typeof Link>, "className"> & {
  /** strong: Soft White to Flame Orange. quiet: muted to Soft White. */
  tone?: LabelLinkTone;
  /** forward: text then →. back: ← then text. */
  arrow?: "forward" | "back";
  className?: string;
};

/**
 * A mono label link inside the site with an arrow: "case study →",
 * "all projects →", "← all writing". One style everywhere a link leads to a
 * case study or a list.
 */
export function ArrowLink({
  tone = "strong",
  arrow = "forward",
  className,
  children,
  ...props
}: ArrowLinkProps) {
  const Icon = arrow === "back" ? ArrowLeft : ArrowRight;
  const icon = <Icon aria-hidden="true" className={arrowIcon} />;

  return (
    <Link
      {...props}
      className={cn(labelLink(tone), arrowNudge[arrow], className)}
    >
      {arrow === "back" && icon}
      {children}
      {arrow === "forward" && icon}
    </Link>
  );
}
