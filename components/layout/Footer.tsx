import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { sections } from "@/lib/navigation";
import { projects } from "@/content/projects";
import { LogoWordmark } from "@/components/ui/Logo";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-border-strong rounded-t-[2.5rem] mt-[-2rem] relative z-20 overflow-hidden shadow-[0_-8px_30px_rgba(0,0,0,0.02)]">
      {/* Large Call to Action Section */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 pt-24 pb-16 md:pt-32 md:pb-24 border-b border-border text-center flex flex-col items-center">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary mb-6 tracking-tight max-w-4xl">
          Have an idea? <br />
          <span className="text-text-secondary">Let&apos;s build it together.</span>
        </h2>
        <a 
          href={`mailto:${profile.links.email}`}
          className="group inline-flex items-center gap-3 bg-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-accent/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-accent/20 mt-8"
        >
          <Mail className="w-5 h-5" />
          Get in touch
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </div>

      {/* Directory Section */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-4 flex flex-col items-start">
            <LogoWordmark className="text-text-primary h-8 w-auto mb-6" />
            <p className="text-text-secondary font-mono text-sm max-w-xs leading-relaxed">
              Engineering solutions that scale. <br />
              Based in India. Available globally.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Navigation */}
            <div className="flex flex-col">
              <h3 className="font-heading text-sm font-semibold text-text-primary mb-6">
                Navigation
              </h3>
              <ul className="flex flex-col gap-4">
                {sections.map((section) => (
                  <li key={section.id}>
                    <Link
                      href={`/#${section.id}`}
                      className="text-sm font-medium text-text-secondary hover:text-accent transition-colors"
                    >
                      {section.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Case Studies */}
            <div className="flex flex-col">
              <h3 className="font-heading text-sm font-semibold text-text-primary mb-6">
                Case Studies
              </h3>
              <ul className="flex flex-col gap-4">
                {projects.slice(0, 3).map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-sm font-medium text-text-secondary hover:text-accent transition-colors flex items-center gap-1 group w-max"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 translate-x-1 group-hover:translate-x-0 group-hover:translate-y-0" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/projects"
                    className="text-sm font-medium text-text-secondary hover:text-accent transition-colors flex items-center gap-1 group w-max"
                  >
                    <span>All case studies</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 translate-x-1 group-hover:translate-x-0 group-hover:translate-y-0" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div className="flex flex-col">
              <h3 className="font-heading text-sm font-semibold text-text-primary mb-6">
                Connect
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <a href={`mailto:${profile.links.email}`} className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">
                    Email
                  </a>
                </li>
                <li>
                  <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary hover:text-accent transition-colors">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 py-8 border-t border-border">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-text-muted">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
