import { eyebrowLabel } from "@/components/ui/styles";
import { cn } from "@/lib/utils";
import { type ChapterId, getChapter } from "@/lib/chapters";

type EyebrowProps = (
  | {
      /** A home-page chapter from lib/chapters: its name comes from there. */
      chapter: ChapterId;
      label?: never;
    }
  | {
      /** Lowercase name, e.g. "design system" or a case study's "problem". */
      label: string;
      chapter?: never;
    }
) & {
  /** h2 when the eyebrow is a section's heading (a case study's parts). */
  as?: "div" | "h2";
  /** Marks the chapter in view with a Flame Orange dot. */
  active?: boolean;
  className?: string;
};

/**
 * Chapter eyebrow above a chapter's h2: "● selected work" in mono. The dot
 * hangs in the margin, so the text lines up with the content below whether
 * or not the dot shows.
 */
export function Eyebrow({
  active = false,
  as: Tag = "div",
  className,
  ...props
}: EyebrowProps) {
  const title = props.chapter ? getChapter(props.chapter).title : props.label;

  return (
    <Tag
      className={cn(
        // font-normal: an h2 is bold by default.
        eyebrowLabel,
        "relative flex items-center font-normal",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "ease-expo absolute right-full mr-2.5 size-1.5 rounded-full transition-colors duration-200",
          active && "bg-accent"
        )}
      />
      <span className="whitespace-nowrap">{title}</span>
    </Tag>
  );
}
