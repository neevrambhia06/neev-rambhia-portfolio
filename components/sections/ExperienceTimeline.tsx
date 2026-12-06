import { experience } from "@/content/experience";
import { Reveal } from "@/components/ui/Reveal";

import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
} from "@/components/reui/timeline";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-bg border-border-strong relative border-t py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <div className="border-border-strong mb-16 flex flex-col justify-between border-b pb-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <h2
              id="experience-heading"
              className="text-h2 font-heading text-text-primary"
            >
              Experience
            </h2>
          </div>
          <p className="text-label text-text-muted hidden font-mono md:block">
            03 / EXPERIENCE
          </p>
        </div>

        <div className="w-full">
          <Timeline defaultValue={experience.length}>
            {experience.map((entry, idx) => (
              <TimelineItem
                key={`${entry.role}-${entry.organization}`}
                step={idx + 1}
                className="mb-16 group-data-[orientation=vertical]/timeline:ms-12 last:mb-0"
              >
                <TimelineHeader>
                  <TimelineSeparator className="bg-border group-data-[orientation=vertical]/timeline:top-2 group-data-[orientation=vertical]/timeline:-left-[2.1rem] group-data-[orientation=vertical]/timeline:h-[calc(100%+3rem)] group-data-[orientation=vertical]/timeline:translate-y-6" />
                  <TimelineIndicator className="border-border bg-bg-elevated flex size-10 items-center justify-center overflow-hidden rounded-none border group-data-[orientation=vertical]/timeline:-left-[3.35rem]">
                    <Reveal
                      scale={0}
                      y={0}
                      duration={0.5}
                      className="bg-surface text-text-primary border-border-strong flex size-10 items-center justify-center border text-sm font-bold"
                    >
                      {entry.organization
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .substring(0, 2)}
                    </Reveal>
                  </TimelineIndicator>
                </TimelineHeader>
                <TimelineContent className="-mt-1 pb-4">
                  <Reveal delay={0.2}>
                    <div className="mb-4 flex flex-col md:flex-row md:items-baseline md:justify-between">
                      <div>
                        <h3 className="text-h3 font-heading text-text-primary">
                          {entry.role}
                        </h3>
                        <p className="text-body-lg text-accent mt-1 font-medium">
                          {entry.organization}
                        </p>
                      </div>
                      <TimelineDate className="text-text-muted mt-2 font-mono text-sm tracking-wider uppercase md:mt-0">
                        {entry.period}
                      </TimelineDate>
                    </div>

                    <div className="border-border-strong bg-bg-elevated shadow-card mt-6 border p-6 md:p-8">
                      <p className="text-body text-text-secondary mb-6">
                        {entry.summary}
                      </p>

                      {entry.highlights && (
                        <ul className="space-y-3">
                          {entry.highlights.map((highlight, hIdx) => (
                            <li
                              key={hIdx}
                              className="text-text-secondary flex items-start text-sm"
                            >
                              <span className="bg-border-strong mt-2 mr-3 h-1.5 w-1.5 shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </div>
      </div>
    </section>
  );
}
