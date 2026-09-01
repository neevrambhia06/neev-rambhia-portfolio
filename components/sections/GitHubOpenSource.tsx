"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Star, GitFork, ExternalLink, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { profile } from "@/content/profile";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

type Repo = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
};

export function GitHubOpenSource() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const username = profile.links.github.split("/").pop() || "neevrambhia06";

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        const originalRepos = data.filter((repo: { fork: boolean }) => !repo.fork).slice(0, 4);
        setRepos(originalRepos);
      })
      .catch((err) => {
        console.error("GitHub API error:", err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [username]);

  return (
    <section id="github" aria-labelledby="github-heading" className="bg-bg py-32 border-t border-border-strong relative">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-border-strong pb-8">
          <div>
            <h2 id="github-heading" className="text-h2 font-heading text-text-primary">
              Open Source
            </h2>
          </div>
          <p className="hidden md:block text-label font-mono text-text-muted">
            06 / OPEN SOURCE
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16">
          
          {/* Left Column - Graph & Profile CTA */}
          <div className="flex flex-col gap-8">
            <Card className="p-8 border-border-strong shadow-card flex flex-col items-start h-auto">
              <h3 className="text-h4 font-heading text-text-primary mb-6 flex items-center gap-2">
                <Activity className="h-5 w-5 text-accent" />
                Contributions
              </h3>
              <div className="w-full overflow-hidden">
                <Image
                  src={`https://ghchart.rshah.org/2563eb/${username}`}
                  alt="GitHub Contribution Graph"
                  width={800}
                  height={150}
                  className="w-full opacity-80"
                  unoptimized
                />
              </div>
            </Card>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between p-6 border border-border-strong bg-surface hover:bg-surface-hover transition-colors group"
            >
              <div className="flex items-center gap-4">
                <GithubIcon className="w-6 h-6 text-text-primary" />
                <div>
                  <p className="text-label font-mono font-bold text-text-primary uppercase tracking-widest">
                    @{username}
                  </p>
                  <p className="text-caption text-text-muted">
                    View Full Profile
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
            </a>
          </div>

          {/* Right Column - Repositories Grid */}
          <div>
            <h3 className="text-h4 font-heading text-text-primary mb-8 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-accent" />
              Recent Engineering Work
            </h3>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="p-8 h-48 flex flex-col justify-center animate-pulse bg-surface border-border-strong">
                    <div className="h-4 bg-border-strong rounded w-1/2 mb-4" />
                    <div className="h-3 bg-border-strong rounded w-full mb-2" />
                    <div className="h-3 bg-border-strong rounded w-5/6" />
                  </Card>
                ))}
              </div>
            ) : error || repos.length === 0 ? (
              <div className="p-8 border border-border-strong bg-surface text-center">
                <p className="text-body text-text-secondary">Unable to load repositories.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {repos.map((repo, index) => (
                  <motion.a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={repo.id}
                    className="block group h-full"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="p-8 h-full flex flex-col group-hover:-translate-y-1 transition-all duration-300 relative bg-bg-elevated border-border-strong rounded-lg">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-body font-bold font-mono text-text-primary truncate pr-4 group-hover:text-accent transition-colors">
                          {repo.name}
                        </h4>
                        <ExternalLink className="h-4 w-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </div>

                      <p className="text-text-secondary text-sm mb-8 flex-grow line-clamp-2">
                        {repo.description || "No description provided."}
                      </p>

                      <div className="flex items-center gap-4 text-xs font-mono text-text-muted border-t border-border pt-4">
                        {repo.language && (
                          <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-accent" />
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" />
                          {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </Card>
                  </motion.a>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
