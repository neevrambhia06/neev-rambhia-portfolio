import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There's no page at this address.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-bg grain relative flex min-h-svh w-full flex-col justify-end overflow-hidden pt-[calc(var(--nav-height)+4rem)] pb-24 outline-none md:pb-32"
    >
      {/* Decorative: the heading carries the message. */}
      <p
        aria-hidden="true"
        className="font-heading text-hero leading-hero tracking-hero text-hairline pointer-events-none absolute top-[var(--nav-height)] right-5 font-bold select-none md:right-8"
      >
        404
      </p>
      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <Eyebrow label="not found" />
        <h1 className="mt-5">this page isn&apos;t here</h1>
        <p className="text-body-lg text-text-muted mt-5 max-w-[36ch]">
          The link may be out of date, or the address mistyped.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/projects" variant="ghost">
            See all projects
          </Button>
        </div>
      </div>
    </main>
  );
}
