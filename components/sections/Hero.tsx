import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ChapterLink } from "@/components/layout/ChapterLink";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Magnetic } from "@/components/ui/Magnetic";
import { ScrollDrift } from "@/components/ui/ScrollDrift";

/** Read at build time: the placeholder panel shows until the photo is added. */
const hasPortrait = existsSync(
  path.join(process.cwd(), "public", profile.portrait.src)
);

/**
 * Chapter 01. Static layout: the intro sequence and the hero's motion come
 * later (R3b). Phones stack headline, portrait, buttons, widget; from lg the
 * portrait stands in the middle between two columns. The giant wordmark is
 * cut off by the section's bottom edge.
 */
export function Hero() {
  const { headline } = profile;
  // One sentence per line, so the headline breaks where it reads.
  const sentences = headline.text.split(/(?<=\.)\s+/);
  const building = projects.find(
    (project) => project.slug === profile.nowBuilding
  );

  return (
    <section
      id="hero"
      className="bg-bg grain relative flex min-h-svh w-full flex-col overflow-hidden"
    >
      <div className="grid flex-1 gap-y-10 px-5 pt-[calc(var(--nav-height)+2.5rem)] pb-12 md:px-8 lg:grid-cols-[minmax(0,1fr)_34%_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:gap-x-8 lg:gap-y-10 lg:pb-16">
        <div className="relative z-10 lg:col-start-1 lg:row-start-1 lg:self-end">
          <Eyebrow chapter="hero" />
          <h1 className="mt-5">
            <span className="sr-only">{profile.name}: </span>
            {sentences.map((sentence, i) => (
              // The mask: padding and a matching negative margin leave room
              // for descenders without moving the line.
              <span
                key={i}
                className="-mb-[0.12em] block overflow-hidden pb-[0.12em]"
              >
                {i > 0 && " "}
                <span
                  className="hero-line block"
                  style={{ "--line": i } as React.CSSProperties}
                >
                  <Accented text={sentence} accent={headline.accent} />
                </span>
              </span>
            ))}
          </h1>
          <p className="text-body-lg text-text-muted mt-5 max-w-[30ch]">
            {profile.role}
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3 lg:col-start-1 lg:row-start-2">
          <Magnetic>
            <ChapterLink chapter="work" className={buttonClasses("primary")}>
              View my work
            </ChapterLink>
          </Magnetic>
          <Button href={profile.links.resume} variant="ghost">
            Resume
          </Button>
        </div>

        <Portrait />

        <div className="relative z-10 flex flex-col gap-8 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-[20rem] lg:self-center lg:justify-self-end">
          {building && (
            <Link
              href={`/projects/${building.slug}`}
              className="glass group ease-expo hover:border-accent flex min-h-11 items-center gap-3 self-start rounded-2xl px-4 py-3 transition-colors duration-200"
            >
              <span
                aria-hidden="true"
                className="bg-accent size-2 shrink-0 rounded-full"
              />
              <span className="text-label text-text-muted font-mono">
                now building
              </span>
              <span className="text-text group-hover:text-accent ease-expo font-medium transition-colors duration-200">
                {building.title}
                <span className="sr-only">, read the case study</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="text-text-muted group-hover:text-accent ease-expo size-4 shrink-0 transition-colors duration-200"
              />
            </Link>
          )}
          <ul className="divide-hairline border-hairline divide-y border-y">
            {profile.stats
              .filter((stat) => stat.heroLabel)
              .map((stat) => (
                <li key={stat.value} className="py-4">
                  <p className="font-heading text-h2 leading-none font-bold tracking-tight">
                    {stat.value}
                    {stat.unit && ` ${stat.unit}`}
                  </p>
                  <p className="text-label text-text-muted mt-2 font-mono">
                    {stat.heroLabel}
                  </p>
                </li>
              ))}
          </ul>
        </div>
      </div>

      {/* The name is in the h1; this is its picture. */}
      <ScrollDrift
        rate={-0.08}
        limit={500}
        aria-hidden="true"
        className="font-heading text-hero leading-hero tracking-hero text-text/90 relative z-20 -mb-[0.2em] flex justify-between px-5 font-bold select-none md:px-8"
      >
        {Array.from("NEEV").map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </ScrollDrift>
    </section>
  );
}

/** `text` with its last `accent` set in Flame Orange. */
function Accented({ text, accent }: { text: string; accent: string }) {
  const at = accent ? text.lastIndexOf(accent) : -1;
  if (at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className="text-accent">{accent}</span>
      {text.slice(at + accent.length)}
    </>
  );
}

/**
 * The portrait with a Flame Orange glow behind it, so the orange reads as rim
 * light. On phones it follows the buttons, capped at 45svh so the headline,
 * role and buttons fit the first screen. From lg it stands behind the
 * wordmark, anchored to the section's bottom edge, and drifts at 0.85x the
 * scroll speed.
 */
function Portrait() {
  return (
    <ScrollDrift
      rate={0.15}
      media="(min-width: 64rem)"
      className="relative mx-auto aspect-[4/5] h-[45svh] max-w-full lg:absolute lg:top-[calc(var(--nav-height)+1.5rem)] lg:bottom-0 lg:left-1/2 lg:z-0 lg:aspect-auto lg:h-auto lg:w-[34%] lg:max-w-[34rem] lg:-translate-x-1/2"
    >
      <div
        aria-hidden="true"
        className="flame-glow absolute -inset-x-[18%] -top-[8%] bottom-[25%] opacity-80 blur-3xl"
      />
      {hasPortrait ? (
        <Image
          src={profile.portrait.src}
          alt={profile.portrait.alt}
          fill
          priority
          sizes="(min-width: 1024px) 34vw, 36vh"
          className="portrait-fade object-cover object-top"
        />
      ) : (
        <div
          aria-hidden="true"
          className="portrait-fade from-surface-2 to-surface absolute inset-0 rounded-t-[2rem] bg-linear-to-b"
        />
      )}
    </ScrollDrift>
  );
}
