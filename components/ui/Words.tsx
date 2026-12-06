import { Fragment } from "react";

/**
 * Text split into words for LineReveal, each an inline-block it can move.
 * Screen readers get the text once, whole: split into spans, some read it
 * word by word.
 */
export function Words({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span data-word="" className="inline-block">
              {word}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
