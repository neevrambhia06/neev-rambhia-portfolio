import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Case studies of the AI/ML and full-stack products Neev has built.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none bg-bg pt-28 pb-32">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-border-strong pb-8">
          <div>
            <h1 className="text-h2 font-heading text-text-primary">
              Case Studies
            </h1>
          </div>
          <p className="hidden md:block text-label font-mono text-text-muted">
            ALL / PROJECTS
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <li key={project.slug}>
              <Card className="p-8 h-full flex flex-col bg-bg-elevated border-border-strong rounded-lg">
                <h2 className="text-h3 font-heading text-text-primary mb-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-text-secondary mb-6 flex-grow">{project.summary}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-4 text-sm font-mono">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read case study: ${project.title}`}
                    className="inline-flex items-center gap-2 text-text-primary hover:text-accent transition-colors group"
                  >
                    Read case study
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repo for ${project.title}`}
                      className="inline-flex items-center gap-1 text-text-muted hover:text-accent transition-colors"
                    >
                      GitHub
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.links?.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live site for ${project.title}`}
                      className="inline-flex items-center gap-1 text-text-muted hover:text-accent transition-colors"
                    >
                      Live
                      <ArrowUpRight className="w-3.5 h-3.5" />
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
