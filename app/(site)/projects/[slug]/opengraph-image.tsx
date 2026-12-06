import { ImageResponse } from "next/og";
import { LogoMark } from "@/lib/og";
import { palette } from "@/lib/palette";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

export const alt = "Case study by Neev Rambhia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SUMMARY_MAX = 140;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/** Cut at a word boundary so the summary fits in ~3 lines. */
function clamp(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:—-]+$/, "")}…`;
}

export default function ProjectOpengraphImage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  // Long titles wrap to two lines; shrink them so the summary still fits.
  const titleSize = project.title.length > 22 ? 64 : 88;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: palette.bg,
        color: palette.text,
        padding: "72px 80px 64px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <LogoMark size={72} />
        <div
          style={{
            display: "flex",
            width: 2,
            height: 40,
            backgroundColor: palette.text,
            margin: "0 28px",
            opacity: 0.25,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 6,
            color: palette.textMuted,
          }}
        >
          CASE STUDY
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: titleSize,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          {project.title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 30,
            lineHeight: 1.35,
            color: palette.textMuted,
            maxWidth: 1000,
          }}
        >
          {clamp(project.summary, SUMMARY_MAX)}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `2px solid ${palette.text}`,
          paddingTop: 24,
          fontSize: 26,
          color: palette.textMuted,
          letterSpacing: 1,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              width: 10,
              height: 10,
              backgroundColor: palette.accent,
              marginRight: 16,
            }}
          />
          Case study · Neev Rambhia
        </div>
        <div style={{ display: "flex" }}>neevrdev.vercel.app</div>
      </div>
    </div>,
    { ...size }
  );
}
