import type { Metadata } from "next";
import { chip } from "@/components/ui/Badge";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { projects, type CaseStudy } from "@/content/projects";
import { jsonLdScript, pageMetadata, siteConfig } from "@/lib/metadata";
import { hasCover, nextProject, projectTag } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — Case Study`,
    description: project.summary,
    path: `/projects/${slug}`,
    type: "article",
    hasOwnOgImage: true,
  });
}

/** The case study's parts, in reading order; each gets a numbered eyebrow. */
const parts = [
  "problem",
  "solution",
  "architecture",
  "development",
  "challenges",
  "result",
] as const satisfies readonly (keyof CaseStudy)[];

/** The lines worth showing: not blank, not a "TODO(content): …" note. */
const written = (lines: string[] = []) =>
  lines.filter((line) => line.trim() !== "" && !line.trim().startsWith("TODO"));

/** Case-study body text: Inter at 1.125rem. */
const bodyText = "text-[1.125rem] leading-[1.7]";

/** Left rail for the eyebrow from lg, a 42rem reading column beside it. */
const partGrid =
  "border-hairline grid gap-6 border-t py-12 md:py-16 lg:grid-cols-[16rem_minmax(0,42rem)] lg:gap-x-12";

function SectionText({ body, bullets }: { body: string[]; bullets: string[] }) {
  return (
    <div className="text-text-muted space-y-5">
      {body.map((paragraph, i) => (
        <p key={i} className={bodyText}>
          {paragraph}
        </p>
      ))}
      {bullets.length > 0 && (
        <ul className="marker:text-text-muted list-disc space-y-3 pl-5">
          {bullets.map((bullet, i) => (
            <li key={i} className={bodyText}>
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * A case study: header with the links out, the cover in a flame glow, the
 * parts with something written under numbered eyebrows, any gallery images,
 * then the next project in `order` (wrapping round to the first).
 */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { caseStudy } = project;
  // A part with nothing written is skipped: "01 / 04", never an empty part.
  const sections = parts.flatMap((id) => {
    const body = written(caseStudy[id].body);
    const bullets = written(caseStudy[id].bullets);
    return body.length || bullets.length ? [{ id, body, bullets }] : [];
  });
  const next = nextProject(project);
  const tag = projectTag(project.slug);
  const images =
    caseStudy.gallery?.filter((img): img is { alt: string; url: string } =>
      Boolean(img.url)
    ) ?? [];

  // Structured Data (SoftwareApplication/Project Schema)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    applicationCategory: "DeveloperApplication",
    author: {
      "@type": "Person",
      name: "Neev Rambhia",
    },
    url: project.links?.live || `${siteConfig.url}/projects/${project.slug}`,
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-bg pb-24 outline-none md:pb-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      <header className="mx-auto w-full max-w-7xl px-5 pt-[calc(var(--nav-height)+2rem)] md:px-8 md:pt-[calc(var(--nav-height)+4rem)]">
        <Link
          href="/projects"
          className="text-label text-text-muted hover:text-text ease-expo -ml-1 inline-flex min-h-11 items-center gap-1.5 px-1 font-mono transition-colors duration-200"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          all projects
        </Link>
        {tag && <p className="text-label text-accent mt-8 font-mono">{tag}</p>}
        <h1 className={tag ? "mt-3" : "mt-8"}>{project.title}</h1>
        <p className="text-body-lg text-text-muted mt-5 max-w-[42rem]">
          {project.summary}
        </p>
        <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((name) => (
            <li key={name} className={chip}>
              {name}
            </li>
          ))}
        </ul>
        {(project.links?.live || project.links?.github) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links?.live && (
              <ExternalButton href={project.links.live} variant="primary">
                live site
              </ExternalButton>
            )}
            {project.links?.github && (
              <ExternalButton
                href={project.links.github}
                variant={project.links?.live ? "ghost" : "primary"}
              >
                github
              </ExternalButton>
            )}
          </div>
        )}
      </header>

      <div className="relative mx-auto mt-12 w-full max-w-7xl px-5 md:mt-16 md:px-8">
        <div
          aria-hidden="true"
          className="flame-glow pointer-events-none absolute inset-x-[15%] -top-[20%] h-[140%] opacity-25 blur-3xl"
        />
        <div className="border-hairline relative aspect-[16/10] overflow-hidden rounded-3xl border md:aspect-[21/9]">
          <ProjectCover
            project={project}
            hasCover={hasCover(project)}
            sizes="(min-width: 80rem) 76rem, 100vw"
            priority
          />
        </div>
      </div>

      <article className="mx-auto mt-16 w-full max-w-7xl px-5 md:mt-24 md:px-8">
        {sections.map(({ id, body, bullets }, i) => (
          <section key={id} className={partGrid}>
            <Eyebrow
              as="h2"
              index={i + 1}
              total={sections.length}
              label={id}
              className="lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:self-start"
            />
            <SectionText body={body} bullets={bullets} />
          </section>
        ))}

        {images.length > 0 && (
          <section className={partGrid}>
            <h2 className="text-label tracking-eyebrow text-text-muted font-mono font-normal">
              gallery
            </h2>
            <div className="flex flex-col gap-6">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="border-hairline bg-surface relative aspect-[16/10] overflow-hidden rounded-3xl border"
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 80rem) 42rem, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </article>

      <nav
        aria-label="Next project"
        className="mx-auto w-full max-w-7xl px-5 md:px-8"
      >
        <Link
          href={`/projects/${next.slug}`}
          className="group border-hairline flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t pt-12 md:pt-16"
        >
          <span className="text-label text-text-muted font-mono">
            <span aria-hidden="true">./</span>next:
          </span>
          <span className="font-heading text-h2 group-hover:text-accent ease-expo font-bold lowercase transition-colors duration-200">
            {next.title}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="text-text-muted group-hover:text-accent ease-expo size-6 self-center transition-[color,translate] duration-200 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </nav>
    </main>
  );
}

/** A Button that leaves the site: new tab, announced to screen readers. */
function ExternalButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "ghost";
  children: React.ReactNode;
}) {
  return (
    <Button
      href={href}
      variant={variant}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </Button>
  );
}
