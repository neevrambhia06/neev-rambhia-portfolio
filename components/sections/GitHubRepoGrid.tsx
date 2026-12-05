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
  );
}
