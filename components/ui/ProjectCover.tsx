import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

type ProjectCoverProps = {
  project: Project;
  /** From lib/projects hasCover: false shows the placeholder panel. */
  hasCover: boolean;
  /** next/image sizes for the space it fills. */
  sizes: string;
  /** The page's LCP image (a case study's cover). */
  priority?: boolean;
  /** Padding that keeps the placeholder's name inside a clipping frame. */
  className?: string;
};

/**
 * A project's screenshot filling its (positioned) parent, or until the file
 * is in public/, a placeholder panel with the project's name in mono.
 */
export function ProjectCover({
  project,
  hasCover,
  sizes,
  priority,
  className,
}: ProjectCoverProps) {
  return hasCover ? (
    <Image
      src={project.cover.src}
      alt={project.cover.alt}
      fill
      sizes={sizes}
      priority={priority}
      draggable={false}
      // Screenshots are wider than their frames: crop from the right, as a
      // narrow browser window would, so the logo and headline stay in view.
      className="object-cover object-left"
    />
  ) : (
    <div
      className={cn(
        "bg-surface-2 grain absolute inset-0 flex items-center justify-center px-[8%]",
        className
      )}
    >
      <span className="text-text-muted text-center font-mono text-[0.875rem] text-balance">
        {project.title}
      </span>
    </div>
  );
}
