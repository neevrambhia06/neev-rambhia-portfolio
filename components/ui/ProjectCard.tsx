import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { CardMedia } from "@/components/ui/ProjectCarousel";
import { PlainLink } from "@/components/ui/PlainLink";

type ProjectCardProps = {
  project: Project;
  /** False until public/ has the cover file: a placeholder panel shows. */
  hasCover: boolean;
  /** A Flame Orange tag above the name: "top 10 · buildathon 2026". */
  tag?: string;
};

const sideLink =
  "text-label text-text-muted hover:text-text ease-expo relative z-10 inline-flex min-h-11 items-center gap-1.5 font-mono transition-colors duration-200";

/**
 * One card in chapter 03's carousel, as an <li> of its track. The whole
 * card opens the case study: the "case study" link's ::after covers it,
 * and draws the focus ring round the card. GitHub and live links sit above
 * that layer. The picture drifts slower than the card (CardMedia) and grows
 * a little on hover.
 */
export function ProjectCard({ project, hasCover, tag }: ProjectCardProps) {
  const { slug, title, outcome, cover, tech, links } = project;

  return (
    <li
      data-card=""
      data-cursor="view"
      className="group bg-bg border-hairline relative flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border md:w-[70%]"
    >
      <div className="border-hairline relative aspect-[16/10] overflow-hidden border-b lg:aspect-auto lg:h-[38svh]">
        <CardMedia>
          <div className="ease-expo absolute inset-0 transition-transform duration-700 motion-safe:group-hover:scale-[1.04]">
            {hasCover ? (
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                sizes="(min-width: 64rem) 70vw, 85vw"
                draggable={false}
                className="object-cover"
              />
            ) : (
              // The layer is 120% of the frame: 14% padding keeps the name
              // inside what shows.
              <div className="bg-surface-2 grain absolute inset-0 flex items-center justify-center px-[14%]">
                <span className="text-text-muted text-center font-mono text-[0.875rem] text-balance">
                  {title}
                </span>
              </div>
            )}
          </div>
        </CardMedia>
      </div>

      <div className="flex flex-1 flex-col gap-6 p-5 md:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[40rem]">
          {tag && (
            <p className="text-label text-accent mb-3 font-mono">{tag}</p>
          )}
          <h3>{title}</h3>
          <p className="text-text-muted mt-2">{outcome}</p>
          <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-2">
            {tech.slice(0, 3).map((name) => (
              <li
                key={name}
                className="border-hairline text-text-muted rounded-full border px-[0.75em] py-[0.25em] font-mono text-[0.75rem]"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-x-6">
          <Link
            href={`/projects/${slug}`}
            draggable={false}
            className="text-label text-text hover:text-accent ease-expo focus-visible:after:outline-accent inline-flex min-h-11 items-center gap-1.5 font-mono transition-colors duration-200 after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px]"
          >
            case study<span className="sr-only">: {title}</span>
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
          {links?.github && (
            <PlainLink href={links.github} className={sideLink}>
              github<span className="sr-only">: {title} source</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </PlainLink>
          )}
          {links?.live && (
            <PlainLink href={links.live} className={sideLink}>
              live<span className="sr-only">: {title} site</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </PlainLink>
          )}
        </div>
      </div>
    </li>
  );
}
