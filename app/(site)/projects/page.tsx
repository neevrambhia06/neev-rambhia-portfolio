import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Case studies of the AI/ML and full-stack products Neev has built.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-bg pt-28 pb-32 outline-none"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="border-border-strong mb-16 flex flex-col justify-between border-b pb-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <h1 className="text-h2 font-heading text-text-primary">
              Case Studies
            </h1>
          </div>
          <p className="text-label text-text-muted hidden font-mono md:block">
            ALL / PROJECTS
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <Card className="bg-bg-elevated border-border-strong flex h-full flex-col rounded-lg p-8">
                <h2 className="text-h3 font-heading text-text-primary mb-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-text-secondary mb-6 flex-grow">
                  {project.summary}
                </p>

                <div className="mb-8 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <div className="border-border flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-4 font-mono text-sm">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read case study: ${project.title}`}
                    className="text-text-primary hover:text-accent group inline-flex items-center gap-2 transition-colors"
                  >
                    Read case study
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repo for ${project.title}`}
                      className="text-text-muted hover:text-accent inline-flex items-center gap-1 transition-colors"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.links?.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live site for ${project.title}`}
                      className="text-text-muted hover:text-accent inline-flex items-center gap-1 transition-colors"
                    >
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
