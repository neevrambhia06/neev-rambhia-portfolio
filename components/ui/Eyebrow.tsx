import { cn } from "@/lib/utils";
import {
  type ChapterId,
  getChapter,
  lastChapterNumber,
  padChapter,
} from "@/lib/chapters";

type EyebrowProps = (
  | {
      /** A home-page chapter from lib/chapters: number and name come from there. */
      chapter: ChapterId;
      index?: never;
      label?: never;
      total?: never;
    }
  | {
      /** For pages outside the home chapters (the design page): 0–9. */
      index: number;
      /** Lowercase name, e.g. "design system". */
      label: string;
      /** The number after the slash, when it isn't the home page's 09. */
      total?: number;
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
 * Chapter eyebrow above a chapter's h2: "03 / 09 selected work" in mono.
 * The dot hangs in the margin, so the text lines up with the content below
 * whether or not the dot shows.
 * Screen readers hear "Chapter 3 of 9: selected work".
 */
export function Eyebrow({
  active = false,
  as: Tag = "div",
  className,
  ...props
}: EyebrowProps) {
  const { number, title } = props.chapter
    ? getChapter(props.chapter)
    : { number: props.index, title: props.label };
  const total = props.total ?? lastChapterNumber;

  return (
    <Tag
      className={cn(
        // font-normal: an h2 is bold by default.
        "text-label tracking-eyebrow text-text-muted relative flex items-center font-mono font-normal",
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
      <span className="whitespace-nowrap">
        <span aria-hidden="true">
          {padChapter(number)} / {padChapter(total)}
        </span>
        <span className="sr-only">
          Chapter {number} of {total}:
        </span>{" "}
        {title}
      </span>
    </Tag>
  );
}
