import type { Metadata } from "next";
import { ProjectCard, ProjectRow } from "@/components/ui/ProjectCard";
import { pageMetadata } from "@/lib/metadata";
import {
  earlierProjects,
  featuredProjects,
  hasCover,
  projectTag,
  projectsInOrder,
} from "@/lib/projects";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Case studies of the AI/ML and full-stack products Neev has built.",
  path: "/projects",
});

/**
 * The featured projects as cards, two columns from md, one on phones; then
 * the earlier ones as rows under a heading of their own. An odd number of
 * cards opens with one across both columns, so no row is left half empty.
 */
export default function ProjectsPage() {
  const lead = featuredProjects.length % 2 === 1;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-bg pt-[calc(var(--nav-height)+4rem)] pb-24 outline-none md:pt-[calc(var(--nav-height)+6rem)] md:pb-32"
    >
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <h1>projects</h1>
        <p className="text-body-lg text-text-muted mt-4">
          {projectsInOrder.length} case studies
        </p>

        <section aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="sr-only">
            selected work
          </h2>
          <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
            {featuredProjects.map((project, i) => (
              <ProjectCard
                key={project.slug}
                layout={lead && i === 0 ? "lead" : "grid"}
                project={project}
                hasCover={hasCover(project)}
                tag={projectTag(project.slug)}
              />
            ))}
          </ul>
        </section>

        {earlierProjects.length > 0 && (
          <section aria-labelledby="earlier-heading" className="mt-24 md:mt-32">
            <h2 id="earlier-heading">earlier work</h2>
            <ul role="list" className="border-hairline mt-8 border-t md:mt-12">
              {earlierProjects.map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
