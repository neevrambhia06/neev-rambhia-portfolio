import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectCarousel } from "@/components/ui/ProjectCarousel";
import { featuredProjects, hasCover, projectTag } from "@/lib/projects";

/**
 * Chapter 03. The featured projects, in `order`, in the one pinned carousel:
 * from lg the chapter holds still while scrolling slides the cards across;
 * below lg and under reduced motion it is a row that swipes
 * (ProjectCarousel).
 */
export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-bg relative w-full py-24 md:py-32"
    >
      <ProjectCarousel
        count={featuredProjects.length}
        label="Selected projects"
        header={
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-x-8 gap-y-4 px-5 md:px-8">
            <div>
              <Eyebrow chapter="work" />
              <h2 id="work-heading" className="mt-5">
                selected work
              </h2>
            </div>
            <ArrowLink href="/projects" tone="quiet">
              all projects
            </ArrowLink>
          </div>
        }
      >
        {featuredProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            hasCover={hasCover(project)}
            tag={projectTag(project.slug)}
          />
        ))}
      </ProjectCarousel>
    </section>
  );
}
