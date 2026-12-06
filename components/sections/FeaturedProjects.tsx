"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { TextLink } from "@/components/ui/TextLink";
import { projects } from "@/content/projects";

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-bg py-24 md:py-32 relative overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-border-strong pb-8 px-2 md:px-8">
          <div>
            <h2 id="projects-heading" className="text-h2 font-heading text-text-primary">
              Selected Work
            </h2>
            <p className="mt-4 text-text-secondary max-w-xl">
              A curated collection of products, systems, and tools I have engineered.
            </p>
          </div>
          <p className="hidden md:block text-label font-mono text-text-muted">
            02 / PROJECTS
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7 }}
          className="w-full relative px-0 md:px-8"
        >
          {/* Swiper Custom Styles via Tailwind arbitrary values in globals or inline */}
          <style dangerouslySetInnerHTML={{
            __html: `
              .swiper-pagination-bullet { background: var(--text-muted); opacity: 0.5; }
              .swiper-pagination-bullet-active { background: var(--accent); opacity: 1; }
              .swiper-3d .swiper-slide-shadow-left,
              .swiper-3d .swiper-slide-shadow-right { background-image: none !important; }
              .swiper { touch-action: pan-y !important; }
            `
          }} />

          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1.1}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              1024: { slidesPerView: 2 },
            }}
            coverflowEffect={{
              rotate: 5,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: false,
            }}
            mousewheel={{
              forceToAxis: true,
              releaseOnEdges: true,
            }}
            touchStartPreventDefault={false}
            touchMoveStopPropagation={false}
            passiveListeners={true}
            pagination={{ clickable: true, dynamicBullets: true }}
            modules={[EffectCoverflow, Pagination, Mousewheel]}
            className="w-full pb-16 pt-8"
          >
            {featured.map((project, index) => (
              <SwiperSlide key={project.slug} className="h-auto">
                <article
                  className="group relative h-full flex flex-col border border-border bg-bg-elevated rounded-2xl overflow-hidden shadow-card transition-all duration-500 hover:shadow-card-hover"
                >
                  {/* Media / Placeholder Area */}
                  <div className="relative bg-surface min-h-[260px] lg:min-h-[320px] flex items-center justify-center overflow-hidden border-b border-border">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--accent-subtle)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />
                    <div className="relative z-10 flex flex-col items-center gap-4 px-8 text-center group-hover:scale-105 transition-transform duration-700">
                      <span className="text-[6rem] md:text-[8rem] font-heading font-bold text-text-primary/[0.03] leading-none select-none" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-sm text-text-muted">
                        TODO(content): Add project screenshot
                      </span>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="flex flex-col flex-grow justify-between p-6 md:p-8">
                    <div>
                      <div className="mb-4 flex flex-wrap gap-2">
                        {project.tech.slice(0, 3).map((tech) => (
                          <Badge key={tech} className="text-[0.65rem]">
                            {tech}
                          </Badge>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="text-[0.65rem] font-mono text-text-muted px-2 py-0.5">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl md:text-2xl font-heading font-bold text-text-primary mb-3">
                        {project.title}
                      </h3>

                      <p className="text-text-secondary mb-6 text-sm md:text-base leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-6 mt-auto">
                      <TextLink
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 font-mono text-sm tracking-wide text-primary font-medium transition-colors hover:text-accent no-underline hover:no-underline"
                      >
                        View Case Study
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </TextLink>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

      </div>
    </section>
  );
}
