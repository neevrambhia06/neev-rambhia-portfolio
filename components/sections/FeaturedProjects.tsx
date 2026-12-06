import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { TextLink } from "@/components/ui/TextLink";
import { Reveal } from "@/components/ui/Reveal";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { projects } from "@/content/projects";

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-bg relative overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-border-strong mb-12 flex flex-col justify-between border-b px-2 pb-8 md:mb-20 md:flex-row md:items-end md:px-8">
          <div>
            <h2
              id="projects-heading"
              className="text-h2 font-heading text-text-primary"
            >
              Selected Work
            </h2>
            <p className="text-text-secondary mt-4 max-w-xl">
              A curated collection of products, systems, and tools I have
              engineered.
            </p>
          </div>
          <p className="text-label text-text-muted hidden font-mono md:block">
            02 / PROJECTS
          </p>
        </div>

        <Reveal
          y={40}
          duration={0.7}
          className="@container relative w-full px-0 md:px-8"
        >
          <div
            id="projects-track"
            role="region"
            aria-label="Featured projects"
            tabIndex={0}
            data-lenis-prevent-wheel
            className="focus-visible:outline-accent flex snap-x snap-mandatory [scrollbar-width:none] gap-6 overflow-x-auto scroll-smooth px-[13%] pt-8 pb-10 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:scroll-auto sm:px-[17%] lg:px-[25%] [&::-webkit-scrollbar]:hidden"
          >
            {featured.map((project, index) => (
              <div
                key={project.slug}
                className="project-slide w-[74cqw] shrink-0 snap-center sm:w-[66cqw] lg:w-[50cqw]"
              >
                <article className="group border-border bg-bg-elevated shadow-card hover:shadow-card-hover relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-500">
                  {/* Media / Placeholder Area */}
                  <div className="bg-surface border-border relative flex min-h-[260px] items-center justify-center overflow-hidden border-b lg:min-h-[320px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--accent-subtle)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />
                    <div className="relative z-10 flex flex-col items-center gap-4 px-8 text-center transition-transform duration-700 group-hover:scale-105">
                      <span
                        className="font-heading text-text-primary/[0.03] text-[6rem] leading-none font-bold select-none md:text-[8rem]"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-text-muted font-mono text-sm">
                        TODO(content): Add project screenshot
                      </span>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="flex flex-grow flex-col justify-between p-6 md:p-8">
                    <div>
                      <div className="mb-4 flex flex-wrap gap-2">
                        {project.tech.slice(0, 3).map((tech) => (
                          <Badge key={tech} className="text-[0.65rem]">
                            {tech}
                          </Badge>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="text-text-muted px-2 py-0.5 font-mono text-[0.65rem]">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading text-text-primary mb-3 text-xl font-bold md:text-2xl">
                        {project.title}
                      </h3>

                      <p className="text-text-secondary mb-6 line-clamp-3 text-sm leading-relaxed md:text-base">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-auto flex items-center gap-6">
                      <TextLink
                        href={`/projects/${project.slug}`}
                        className="text-primary hover:text-accent inline-flex items-center gap-2 font-mono text-sm font-medium tracking-wide no-underline transition-colors hover:no-underline"
                      >
                        View Case Study
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </TextLink>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <CarouselControls
            targetId="projects-track"
            label="Featured projects controls"
          />
        </Reveal>
      </div>
    </section>
  );
}
