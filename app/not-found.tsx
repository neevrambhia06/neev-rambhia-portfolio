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
      className="bg-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-6 text-center outline-none"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-heading text-border mb-4 text-[120px] leading-none font-black tracking-tighter select-none md:text-[200px]">
          404
        </h1>
        <h2 className="font-heading text-text-primary mb-6 text-2xl font-medium md:text-3xl">
          Path Not Found
        </h2>
        <p className="text-text-secondary mx-auto mb-12 max-w-md text-lg">
          The requested system route does not exist. You may have mistyped the
          address or the page may have moved.
        </p>

        <Link
          href="/"
          className="bg-primary hover:bg-primary-hover group inline-flex items-center gap-2 rounded-md px-8 py-4 font-mono text-sm tracking-widest text-white uppercase transition-colors"
        >
          Return to Foundation
        </Link>
      </div>
    </main>
  );
}
