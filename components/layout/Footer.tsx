import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { sections } from "@/lib/navigation";
import { projects } from "@/content/projects";
import { LogoWordmark } from "@/components/ui/Logo";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export function Footer() {
  return (
    <footer className="bg-surface border-border-strong relative z-20 mt-[-2rem] w-full overflow-hidden rounded-t-[2.5rem] border-t shadow-[0_-8px_30px_rgba(0,0,0,0.02)]">
      {/* Large Call to Action Section */}
      <div className="border-border mx-auto flex w-full max-w-7xl flex-col items-center border-b px-6 pt-24 pb-16 text-center sm:px-8 md:pt-32 md:pb-24">
        <h2 className="font-heading text-text-primary mb-6 max-w-4xl text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          Have an idea? <br />
          <span className="text-text-secondary">
            Let&apos;s build it together.
          </span>
        </h2>
        <a
          href={`mailto:${profile.links.email}`}
          className="group bg-accent hover:bg-accent/90 shadow-accent/20 mt-8 inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-medium text-white shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          <Mail className="h-5 w-5" />
          Get in touch
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </div>

      {/* Directory Section */}
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-8">
          {/* Brand Info */}
          <div className="flex flex-col items-start md:col-span-4">
            <LogoWordmark className="text-text-primary mb-6 h-8 w-auto" />
            <p className="text-text-secondary max-w-xs font-mono text-sm leading-relaxed">
              Engineering solutions that scale. <br />
              Based in India. Available globally.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            {/* Navigation */}
            <div className="flex flex-col">
              <h3 className="font-heading text-text-primary mb-6 text-sm font-semibold">
                Navigation
              </h3>
              <ul className="flex flex-col gap-4">
                {sections.map((section) => (
                  <li key={section.id}>
                    <Link
                      href={`/#${section.id}`}
                      className="text-text-secondary hover:text-accent text-sm font-medium transition-colors"
                    >
                      {section.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Case Studies */}
            <div className="flex flex-col">
              <h3 className="font-heading text-text-primary mb-6 text-sm font-semibold">
                Case Studies
              </h3>
              <ul className="flex flex-col gap-4">
                {projects.slice(0, 3).map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-text-secondary hover:text-accent group flex w-max items-center gap-1 text-sm font-medium transition-colors"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 translate-x-1 -translate-y-1 opacity-0 transition-opacity group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/projects"
                    className="text-text-secondary hover:text-accent group flex w-max items-center gap-1 text-sm font-medium transition-colors"
                  >
                    <span>All case studies</span>
                    <ArrowUpRight className="h-3.5 w-3.5 translate-x-1 -translate-y-1 opacity-0 transition-opacity group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div className="flex flex-col">
              <h3 className="font-heading text-text-primary mb-6 text-sm font-semibold">
                Connect
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href={`mailto:${profile.links.email}`}
                    className="text-text-secondary hover:text-accent text-sm font-medium transition-colors"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-accent text-sm font-medium transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-accent text-sm font-medium transition-colors"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-border mx-auto w-full max-w-7xl border-t px-6 py-8 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-text-muted font-mono text-xs">
            &copy; {new Date().getFullYear()} {profile.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
