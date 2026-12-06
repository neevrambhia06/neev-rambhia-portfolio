import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type CaseStudySection } from "@/content/projects";
import { jsonLdScript, pageMetadata, siteConfig } from "@/lib/metadata";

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

function SectionText({ section }: { section: CaseStudySection }) {
  if (!section) return null;
  return (
    <div className="flex flex-col gap-4">
      {section.body.map((p, i) => (
        <p key={i} className="text-body-lg text-text-secondary leading-relaxed">
          {p}
        </p>
      ))}
      {section.bullets && (
        <ul className="mt-4 space-y-3">
          {section.bullets.map((b, i) => (
            <li
              key={i}
              className="text-body-lg text-text-secondary flex items-start gap-3"
            >
              <span className="text-accent mt-1.5 shrink-0 text-sm">✦</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { caseStudy } = project;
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
      className="bg-bg min-h-svh pb-32 outline-none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      {/* ── Architectural Header ── */}
      <header className="border-border bg-surface relative overflow-hidden border-b px-6 pt-40 pb-24 sm:px-12 md:px-24">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <Link
              href="/#projects"
              className="text-text-muted hover:text-accent mb-12 inline-flex font-mono text-sm tracking-widest uppercase transition-colors"
            >
              ← Back to Selected Work
            </Link>
            <h1 className="font-heading text-text-primary mb-6 text-5xl leading-none font-bold tracking-tight md:text-7xl">
              {project.title}
            </h1>
            <p className="text-text-secondary max-w-2xl text-xl leading-relaxed md:text-2xl">
              {project.summary}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-4">
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary flex items-center justify-center gap-2 px-8 py-4 font-mono text-sm tracking-widest text-white uppercase transition-opacity hover:opacity-80"
              >
                Live Deployment ↗
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border-strong text-text-primary hover:bg-border flex items-center justify-center gap-2 border px-8 py-4 font-mono text-sm tracking-widest uppercase transition-colors"
              >
                Source Repository ↗
              </a>
            )}
          </div>
        </div>
      </header>

      <article className="mx-auto mt-24 w-full max-w-7xl px-6 sm:px-12 md:px-24">
        {/* ── Split View: Context & Tech ── */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="flex flex-col gap-24 lg:col-span-8">
            {/* Problem & Solution */}
            <div className="flex flex-col gap-16">
              {caseStudy.problem && (
                <section>
                  <h2 className="font-heading text-text-primary mb-6 text-3xl font-bold">
                    The Problem
                  </h2>
                  <SectionText section={caseStudy.problem} />
                </section>
              )}
              {caseStudy.solution && (
                <section className="border-accent border-l-2 py-2 pl-8">
                  <h2 className="font-heading text-text-primary mb-6 text-2xl font-bold">
                    The Solution
                  </h2>
                  <SectionText section={caseStudy.solution} />
                </section>
              )}
            </div>

            {/* Architecture Focus Banner */}
            {caseStudy.architecture && (
              <section className="bg-surface border-border-strong group relative overflow-hidden rounded-lg border p-8 md:p-12">
                <div className="bg-border-strong/10 absolute top-0 right-0 h-32 w-32 rounded-bl-[100px] transition-transform group-hover:scale-110" />
                <h2 className="font-heading text-text-primary mb-6 text-3xl font-bold">
                  System Architecture
                </h2>
                <SectionText section={caseStudy.architecture} />
              </section>
            )}

            {/* Development & Challenges */}
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
              {caseStudy.development && (
                <section>
                  <h2 className="font-heading text-text-primary mb-6 text-2xl font-bold">
                    Development
                  </h2>
                  <SectionText section={caseStudy.development} />
                </section>
              )}
              {caseStudy.challenges && (
                <section>
                  <h2 className="font-heading text-text-primary mb-6 text-2xl font-bold">
                    Engineering Challenges
                  </h2>
                  <SectionText section={caseStudy.challenges} />
                </section>
              )}
            </div>
          </div>

          {/* Sticky Sidebar: Tech Stack & Results */}
          <aside className="flex flex-col gap-12 lg:col-span-4">
            <div className="sticky top-32 flex flex-col gap-12">
              {/* Tech Stack Tags */}
              <section className="flex flex-col gap-6">
                <h3 className="text-text-primary font-mono text-sm tracking-widest uppercase">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-bg border-border-strong text-text-secondary rounded-md border px-3 py-1.5 font-mono text-xs uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              {/* Business / Technical Results */}
              {caseStudy.result && (
                <section className="bg-accent-subtle border-accent/20 rounded-lg border p-8">
                  <h3 className="text-text-primary mb-6 font-mono text-sm tracking-widest uppercase">
                    Outcomes
                  </h3>
                  <div className="[&_p]:text-text-secondary [&_li]:text-text-secondary">
                    <SectionText section={caseStudy.result} />
                  </div>
                </section>
              )}
            </div>
          </aside>
        </div>

        {/* ── Full-Width Gallery ── */}
        {images.length > 0 && (
          <section className="mt-32">
            <h2 className="font-heading text-text-primary border-border-strong mb-12 border-b pb-4 text-2xl font-bold">
              Visual Reference
            </h2>
            <div className="flex flex-col gap-8">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="bg-surface border-border-strong relative aspect-[21/9] w-full overflow-hidden border"
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1152px) 100vw, 1152px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
