import Image from "next/image";
import { BookOpen, ExternalLink, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { profile } from "@/content/profile";
import { featuredRepos } from "@/content/github";
import { GitHubRepoGrid, type Repo } from "@/components/sections/GitHubRepoGrid";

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

export async function GitHubOpenSource() {
  const username = profile.links.github.split("/").pop() || "neevrambhia06";

  // Fetched on the server and cached for an hour; the browser never calls the GitHub API.
  const results = await Promise.allSettled(
    featuredRepos.map(async (name): Promise<Repo> => {
      const res = await fetch(`https://api.github.com/repos/${username}/${name}`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) throw new Error(`GitHub API ${res.status} for ${name}`);
      const data: Repo = await res.json();
      // Pass only the fields the cards use, not the full API response, to the client component.
      return {
        id: data.id,
        name: data.name,
        description: data.description,
        language: data.language,
        stargazers_count: data.stargazers_count,
        forks_count: data.forks_count,
        html_url: data.html_url,
      };
    })
  );

  const repos: Repo[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") repos.push(result.value);
    else console.error("GitHub API error:", result.reason);
  }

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
              Selected Repositories
            </h3>

            {repos.length === 0 ? (
              <div className="p-8 border border-border-strong bg-surface text-center">
                <p className="text-body text-text-secondary">Unable to load repositories.</p>
              </div>
            ) : (
              <GitHubRepoGrid repos={repos} />
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
