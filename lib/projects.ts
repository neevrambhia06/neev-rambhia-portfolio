import { profile } from "@/content/profile";
import { projects, type Project } from "@/content/projects";
import { existsInPublic } from "@/lib/public-files";

/** Every project by its `order`, never by where it sits in content/projects. */
export const projectsInOrder = [...projects].sort((a, b) => a.order - b.order);

// A shared `order` would silently fall back to the array's order.
projectsInOrder.forEach((project, i) => {
  const before = projectsInOrder[i - 1];
  if (before?.order === project.order) {
    throw new Error(
      `content/projects: "${before.slug}" and "${project.slug}" share order ${project.order}`
    );
  }
});

/** Chapter 03's carousel and the cards at the top of /projects. */
export const featuredProjects = projectsInOrder.filter((p) => p.featured);

/** The rest: the "earlier work" rows on /projects. */
export const earlierProjects = projectsInOrder.filter((p) => !p.featured);

/** The case study after this one, wrapping round to the first. */
export function nextProject(project: Project) {
  const i = projectsInOrder.findIndex((p) => p.slug === project.slug);
  return projectsInOrder[(i + 1) % projectsInOrder.length];
}

/** Whether the cover is in public/ yet; until it is, a placeholder panel. */
export const hasCover = (project: Project) => existsInPublic(project.cover.src);

/** A stat tied to the project, as its tag: "top 10 · buildathon 2026". */
export function projectTag(slug: string) {
  const stat = profile.stats.find((s) => s.project === slug);
  return (
    stat && `${stat.value} · ${stat.heroLabel ?? stat.label}`.toLowerCase()
  );
}
