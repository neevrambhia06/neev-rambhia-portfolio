import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { journey, type JourneyEntry } from "@/content/journey";
import { projects } from "@/content/projects";
import { chip } from "@/components/ui/Badge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JourneyList, JourneyYear } from "@/components/sections/JourneyParts";

/**
 * Chapter 05. The years, oldest first, down a rail that fills in Flame Orange
 * as the reader scrolls. Each year is an h3 beside its entries (h4s).
 */
export function Journey() {
  return (
    <section id="journey" className="bg-bg relative w-full py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Eyebrow chapter="journey" />
        <h2 className="mt-5">the road so far</h2>

        <JourneyList className="mt-12 md:mt-20">
          {journey.map(({ year, entries }) => (
            <JourneyYear key={year} year={year}>
              <ul
                role="list"
                className="flex flex-col gap-10 md:gap-14 md:pt-3"
              >
                {entries.map((entry) => (
                  <Entry key={entry.title} entry={entry} />
                ))}
              </ul>
            </JourneyYear>
          ))}
        </JourneyList>
      </div>
    </section>
  );
}

function Entry({ entry }: { entry: JourneyEntry }) {
  const { title, organization, summary, tag, dates } = entry;
  const project = entry.project
    ? projects.find((p) => p.slug === entry.project)
    : undefined;
  if (entry.project && !project) {
    throw new Error(
      `content/journey links to a missing project "${entry.project}"`
    );
  }

  return (
    <li className="max-w-[36rem]">
      <h4 className="font-heading text-h3 text-text font-semibold">{title}</h4>
      <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-text font-medium">{organization}</span>
        {dates && (
          <span className="text-label text-text-muted font-mono">{dates}</span>
        )}
      </p>
      <p className="text-text-muted mt-3">{summary}</p>
      {(tag || project) && (
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          {tag && <span className={chip}>{tag}</span>}
          {project && (
            <Link
              href={`/projects/${project.slug}`}
              className="text-label text-text hover:text-accent ease-expo inline-flex min-h-11 items-center gap-1.5 font-mono transition-colors duration-200"
            >
              case study<span className="sr-only">: {project.title}</span>
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          )}
        </div>
      )}
    </li>
  );
}
