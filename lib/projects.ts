import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/content/profile";
import type { Project } from "@/content/projects";

/**
 * Whether the project's cover is in public/ yet. Read at build time (server
 * only): until it is, cards and case studies show a placeholder panel.
 */
export const hasCover = (project: Project) =>
  existsSync(path.join(process.cwd(), "public", project.cover.src));

/** A stat tied to the project, as its tag: "top 10 · buildathon 2026". */
export function projectTag(slug: string) {
  const stat = profile.stats.find((s) => s.project === slug);
  return (
    stat && `${stat.value} · ${stat.heroLabel ?? stat.label}`.toLowerCase()
  );
}
