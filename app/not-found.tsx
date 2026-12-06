import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Not Found",
  description: "The requested path could not be found.",
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-bg flex min-h-screen flex-col items-center justify-center p-6 text-center outline-none"
    >
      {/* Decorative: a faint backdrop for the heading, which carries the message. */}
      <p
        aria-hidden="true"
        className="font-heading text-hairline text-[7.5rem] leading-none font-bold tracking-tighter select-none md:text-[12.5rem]"
      >
        404
      </p>
      <h1 className="font-heading text-text mt-20 mb-6 text-2xl font-medium md:text-3xl">
        Path Not Found
      </h1>
      <p className="text-text-muted mx-auto mb-12 max-w-md text-lg">
        The requested system route does not exist. You may have mistyped the
        address or the page may have moved.
      </p>

      <Link
        href="/"
        className="bg-text hover:bg-accent group text-bg inline-flex items-center gap-2 rounded-md px-8 py-4 font-mono text-sm tracking-widest uppercase transition-colors"
      >
        Return to Foundation
      </Link>
    </main>
  );
}
