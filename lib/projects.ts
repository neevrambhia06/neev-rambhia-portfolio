import { profile } from "@/content/profile";
import type { Project } from "@/content/projects";
import { existsInPublic } from "@/lib/public-files";

/** Whether the cover is in public/ yet; until it is, a placeholder panel. */
export const hasCover = (project: Project) => existsInPublic(project.cover.src);

/** A stat tied to the project, as its tag: "top 10 · buildathon 2026". */
export function projectTag(slug: string) {
  const stat = profile.stats.find((s) => s.project === slug);
  return (
    stat && `${stat.value} · ${stat.heroLabel ?? stat.label}`.toLowerCase()
  );
}
