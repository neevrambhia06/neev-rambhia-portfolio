import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { ogOptions, ogSize, SocialCard } from "@/lib/og";
import { palette } from "@/lib/palette";
import { projects } from "@/content/projects";

export const alt = "Case study by Neev Rambhia";
export const size = ogSize;
export const contentType = "image/png";

const SUMMARY_MAX = 120;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/** Cut at a word boundary so the summary fits in two lines. */
function clamp(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:—-]+$/, "")}…`;
}

export default async function ProjectOpengraphImage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  // Long titles wrap to two lines; shrink them so the summary still fits.
  const titleSize = project.title.length > 22 ? 80 : 112;

  return new ImageResponse(
    <SocialCard label="case study" path={`/projects/${project.slug}`}>
      <div
        style={{
          display: "flex",
          maxWidth: 980,
          fontSize: titleSize,
          fontWeight: 700,
          letterSpacing: titleSize * -0.035,
          lineHeight: 0.95,
        }}
      >
        {project.title}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 28,
          maxWidth: 1000,
          fontSize: 32,
          lineHeight: 1.35,
          color: palette.textMuted,
        }}
      >
        {clamp(project.summary, SUMMARY_MAX)}
      </div>
    </SocialCard>,
    await ogOptions()
  );
}
