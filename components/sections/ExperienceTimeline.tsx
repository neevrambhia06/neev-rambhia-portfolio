"use client";

import { useRef } from "react";
import { experience } from "@/content/experience";
import { gsap, useGSAP } from "@/lib/gsap";

import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
} from "@/components/reui/timeline";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

export function ExperienceTimeline() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Find all timeline items
        const entries = gsap.utils.toArray<HTMLElement>(".timeline-entry");
        entries.forEach((entry) => {
          const content = entry.querySelector(".timeline-content");
          const indicator = entry.querySelector(".timeline-indicator");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: entry,
              start: "top 85%",
              once: true,
            },
          });

          if (indicator) {
            tl.from(indicator, {
              scale: 0,
              opacity: 0,
              duration: 0.5,
              ease: "back.out(2)",
            });
          }

          if (content) {
            tl.from(
              content,
              {
                opacity: 0,
                y: 20,
                duration: 0.6,
                ease: "power2.out",
              },
              "-=0.3"
            );
          }
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      id="experience"
      ref={root}
      aria-labelledby="experience-heading"
      className="bg-bg py-32 border-t border-border-strong relative"
    >
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-border-strong pb-8">
          <div>
            <h2 id="experience-heading" className="text-h2 font-heading text-text-primary">
              Experience
            </h2>
          </div>
          <p className="hidden md:block text-label font-mono text-text-muted">
            03 / EXPERIENCE
          </p>
        </div>

        <div className="w-full">
          <Timeline defaultValue={experience.length}>
            {experience.map((entry, idx) => (
              <TimelineItem
                key={`${entry.role}-${entry.organization}`}
                step={idx + 1}
                className="timeline-entry group-data-[orientation=vertical]/timeline:ms-12 mb-16 last:mb-0"
              >
                <TimelineHeader>
                  <TimelineSeparator className="bg-border group-data-[orientation=vertical]/timeline:top-2 group-data-[orientation=vertical]/timeline:-left-[2.1rem] group-data-[orientation=vertical]/timeline:h-[calc(100%+3rem)] group-data-[orientation=vertical]/timeline:translate-y-6" />
                  <TimelineIndicator className="timeline-indicator size-10 overflow-hidden rounded-none border border-border group-data-[orientation=vertical]/timeline:-left-[3.35rem] bg-bg-elevated flex items-center justify-center">
                    <Avatar className="size-10">
                      <AvatarFallback className="text-sm font-bold bg-surface text-text-primary">
                        {entry.organization
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                  </TimelineIndicator>
                </TimelineHeader>
                <TimelineContent className="timeline-content -mt-1 pb-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-4">
                    <div>
                      <h3 className="text-h3 font-heading text-text-primary">{entry.role}</h3>
                      <p className="text-body-lg text-accent font-medium mt-1">{entry.organization}</p>
                    </div>
                    <TimelineDate className="mt-2 md:mt-0 font-mono text-text-muted text-sm uppercase tracking-wider">
                      {entry.period}
                    </TimelineDate>
                  </div>

                  <div className="border border-border-strong bg-bg-elevated shadow-card p-6 md:p-8 mt-6">
                    <p className="text-body text-text-secondary mb-6">{entry.summary}</p>
                    
                    {entry.highlights && (
                      <ul className="space-y-3">
                        {entry.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="flex items-start text-sm text-text-secondary">
                            <span className="w-1.5 h-1.5 bg-border-strong mt-2 mr-3 shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </div>

      </div>
    </section>
  );
}
