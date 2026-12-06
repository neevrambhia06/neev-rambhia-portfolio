import Image from "next/image";
import { BookOpen, ExternalLink, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { profile } from "@/content/profile";
import { featuredRepos } from "@/content/github";
import {
  GitHubRepoGrid,
  type Repo,
} from "@/components/sections/GitHubRepoGrid";
import { GithubIcon } from "@/components/ui/icons";

export async function GitHubOpenSource() {
  const username = profile.links.github.split("/").pop() || "neevrambhia06";

  // Fetched on the server and cached for an hour; the browser never calls the GitHub API.
  const results = await Promise.allSettled(
    featuredRepos.map(async (name): Promise<Repo> => {
      const res = await fetch(
        `https://api.github.com/repos/${username}/${name}`,
        {
          next: { revalidate: 3600 },
          headers: { Accept: "application/vnd.github+json" },
        }
      );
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
    <section
      id="github"
      aria-labelledby="github-heading"
      className="bg-bg border-border-strong relative border-t py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="border-border-strong mb-16 flex flex-col justify-between border-b pb-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <h2
              id="github-heading"
              className="text-h2 font-heading text-text-primary"
            >
              Open Source
            </h2>
          </div>
          <p className="text-label text-text-muted hidden font-mono md:block">
            06 / OPEN SOURCE
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          {/* Left Column - Graph & Profile CTA */}
          <div className="flex flex-col gap-8">
            <Card className="border-border-strong shadow-card flex h-auto flex-col items-start p-8">
              <h3 className="text-h3 font-heading text-text-primary mb-6 flex items-center gap-2">
                <Activity className="text-accent h-5 w-5" />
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
              className="border-border-strong bg-surface hover:bg-surface-hover group inline-flex items-center justify-between border p-6 transition-colors"
            >
              <div className="flex items-center gap-4">
                <GithubIcon className="text-text-primary h-6 w-6" />
                <div>
                  <p className="text-label text-text-primary font-mono font-bold tracking-widest uppercase">
                    @{username}
                  </p>
                  <p className="text-caption text-text-muted">
                    View Full Profile
                  </p>
                </div>
              </div>
              <ExternalLink className="text-text-muted group-hover:text-accent h-4 w-4 transition-colors" />
            </a>
          </div>

          {/* Right Column - Repositories Grid */}
          <div>
            <h3 className="text-h3 font-heading text-text-primary mb-8 flex items-center gap-2">
              <BookOpen className="text-accent h-5 w-5" />
              Selected Repositories
            </h3>

            {repos.length === 0 ? (
              <div className="border-border-strong bg-surface border p-8 text-center">
                <p className="text-body text-text-secondary">
                  Unable to load repositories.
                </p>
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
