import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectCarousel } from "@/components/ui/ProjectCarousel";

/** Read at build time: a card shows a placeholder until its cover exists. */
const inPublic = (src: string) =>
  existsSync(path.join(process.cwd(), "public", src));

/** A stat tied to the project, as its tag: "top 10 · buildathon 2026". */
function tagFor(slug: string) {
  const stat = profile.stats.find((s) => s.project === slug);
  return (
    stat && `${stat.value} · ${stat.heroLabel ?? stat.label}`.toLowerCase()
  );
}

/**
 * Chapter 03. The featured projects in the one pinned carousel: from lg the
 * chapter holds still while scrolling slides the cards across; below lg and
 * under reduced motion it is a row that swipes (ProjectCarousel).
 */
export function Work() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-bg relative w-full py-24 md:py-32"
    >
      <ProjectCarousel
        count={featured.length}
        label="Selected projects"
        header={
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-x-8 gap-y-4 px-5 md:px-8">
            <div>
              <Eyebrow chapter="work" />
              <h2 id="work-heading" className="mt-5">
                selected work
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-label text-text-muted hover:text-text ease-expo inline-flex min-h-11 items-center gap-1.5 font-mono transition-colors duration-200"
            >
              all projects
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
        }
      >
        {featured.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            hasCover={inPublic(project.cover.src)}
            tag={tagFor(project.slug)}
          />
        ))}
      </ProjectCarousel>
    </section>
  );
}
