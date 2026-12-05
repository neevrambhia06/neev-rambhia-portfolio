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
            <li key={i} className="flex items-start gap-3 text-body-lg text-text-secondary">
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
    caseStudy.gallery?.filter((img): img is { alt: string; url: string } => Boolean(img.url)) ?? [];

  // Structured Data (SoftwareApplication/Project Schema)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": project.title,
    "description": project.summary,
    "applicationCategory": "DeveloperApplication",
    "author": {
      "@type": "Person",
      "name": "Neev Rambhia"
    },
    "url": project.links?.live || `${siteConfig.url}/projects/${project.slug}`
  };

  return (
    <main id="main-content" tabIndex={-1} className="outline-none bg-bg min-h-svh pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      {/* ── Architectural Header ── */}
      <header className="pt-40 pb-24 px-6 sm:px-12 md:px-24 border-b border-border bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="w-full max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row gap-12 justify-between items-start md:items-end">
          <div className="max-w-3xl">
            <Link
              href="/#projects"
              className="font-mono text-sm uppercase tracking-widest text-text-muted hover:text-accent transition-colors mb-12 inline-flex"
            >
              ← Back to Selected Work
            </Link>
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-text-primary mb-6 leading-none tracking-tight">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary max-w-2xl leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-col gap-4 shrink-0">
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:opacity-80 text-white font-mono text-sm uppercase tracking-widest px-8 py-4 transition-opacity flex items-center justify-center gap-2"
              >
                Live Deployment ↗
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border-strong text-text-primary hover:bg-border font-mono text-sm uppercase tracking-widest px-8 py-4 transition-colors flex items-center justify-center gap-2"
              >
                Source Repository ↗
              </a>
            )}
          </div>
        </div>
      </header>

      <article className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-24 mt-24">
        
        {/* ── Split View: Context & Tech ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          <div className="lg:col-span-8 flex flex-col gap-24">
            
            {/* Problem & Solution */}
            <div className="flex flex-col gap-16">
              {caseStudy.problem && (
                <section>
                  <h2 className="text-3xl font-heading font-bold text-text-primary mb-6">The Problem</h2>
                  <SectionText section={caseStudy.problem} />
                </section>
              )}
              {caseStudy.solution && (
                <section className="border-l-2 border-accent pl-8 py-2">
                  <h2 className="text-2xl font-heading font-bold text-text-primary mb-6">The Solution</h2>
                  <SectionText section={caseStudy.solution} />
                </section>
              )}
            </div>

            {/* Architecture Focus Banner */}
            {caseStudy.architecture && (
              <section className="bg-surface border border-border-strong p-8 md:p-12 relative overflow-hidden group rounded-lg">
                <div className="absolute top-0 right-0 w-32 h-32 bg-border-strong/10 rounded-bl-[100px] transition-transform group-hover:scale-110" />
                <h2 className="text-3xl font-heading font-bold text-text-primary mb-6">System Architecture</h2>
                <SectionText section={caseStudy.architecture} />
              </section>
            )}

            {/* Development & Challenges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {caseStudy.development && (
                <section>
                  <h2 className="text-2xl font-heading font-bold text-text-primary mb-6">Development</h2>
                  <SectionText section={caseStudy.development} />
                </section>
              )}
              {caseStudy.challenges && (
                <section>
                  <h2 className="text-2xl font-heading font-bold text-text-primary mb-6">Engineering Challenges</h2>
                  <SectionText section={caseStudy.challenges} />
                </section>
              )}
            </div>

          </div>

          {/* Sticky Sidebar: Tech Stack & Results */}
          <aside className="lg:col-span-4 flex flex-col gap-12">
            <div className="sticky top-32 flex flex-col gap-12">
              
              {/* Tech Stack Tags */}
              <section className="flex flex-col gap-6">
                <h3 className="font-mono text-sm uppercase tracking-widest text-text-primary">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-bg border border-border-strong text-text-secondary font-mono text-xs uppercase px-3 py-1.5 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              {/* Business / Technical Results */}
              {caseStudy.result && (
                <section className="bg-accent-subtle border border-accent/20 p-8 rounded-lg">
                  <h3 className="font-mono text-sm uppercase tracking-widest text-text-primary mb-6">Outcomes</h3>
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
            <h2 className="text-2xl font-heading font-bold text-text-primary mb-12 border-b border-border-strong pb-4">
              Visual Reference
            </h2>
            <div className="flex flex-col gap-8">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="w-full aspect-[21/9] bg-surface border border-border-strong relative overflow-hidden"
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
