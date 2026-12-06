"use client";

import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";

export type Repo = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
};

export function GitHubRepoGrid({ repos }: { repos: Repo[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {repos.map((repo, index) => (
        <motion.a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          key={repo.id}
          className="group block h-full"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card className="bg-bg-elevated border-border-strong relative flex h-full flex-col rounded-lg p-8 transition-all duration-300 group-hover:-translate-y-1">
            <div className="mb-4 flex items-start justify-between">
              <h4 className="text-body text-text-primary group-hover:text-accent truncate pr-4 font-mono font-bold transition-colors">
                {repo.name}
              </h4>
              <ExternalLink className="text-text-muted h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>

            <p className="text-text-secondary mb-8 line-clamp-2 flex-grow text-sm">
              {repo.description || "No description provided."}
            </p>

            <div className="text-text-muted border-border flex items-center gap-4 border-t pt-4 font-mono text-xs">
              {repo.language && (
                <span className="flex items-center gap-1.5">
                  <span className="bg-accent h-1.5 w-1.5" />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5" />
                {repo.stargazers_count}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5" />
                {repo.forks_count}
              </span>
            </div>
          </Card>
        </motion.a>
      ))}
    </div>
  );
}
