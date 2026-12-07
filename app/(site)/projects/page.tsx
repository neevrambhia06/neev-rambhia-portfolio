import type { Metadata } from "next";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
import { hasCover, projectTag } from "@/lib/projects";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Case studies of the AI/ML and full-stack products Neev has built.",
  path: "/projects",
});

/** Every project as a card: two columns from md, one on phones. */
export default function ProjectsPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-bg pt-[calc(var(--nav-height)+4rem)] pb-24 outline-none md:pt-[calc(var(--nav-height)+6rem)] md:pb-32"
    >
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <h1>projects</h1>
        <p className="text-body-lg text-text-muted mt-4">
          {projects.length} case studies
        </p>

        <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              layout="grid"
              project={project}
              hasCover={hasCover(project)}
              tag={projectTag(project.slug)}
            />
          ))}
        </ul>
      </div>
    </main>
  );
}
