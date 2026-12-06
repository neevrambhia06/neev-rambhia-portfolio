import { Intro } from "@/components/sections/Intro";
import { Hero } from "@/components/sections/Hero";
import { Dossier } from "@/components/sections/Dossier";
import type { Metadata } from "next";
import { jsonLdScript, pageMetadata, personJsonLd } from "@/lib/metadata";

import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Hackathon } from "@/components/sections/Hackathon";
import { TechStack } from "@/components/sections/TechStack";
import { GitHubOpenSource } from "@/components/sections/GitHubOpenSource";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = pageMetadata({
  title: { absolute: "Neev Rambhia — AI/ML engineer & full-stack developer" },
  description:
    "AI/ML engineering student building full-stack AI products, from machine learning models to backend systems and clean interfaces. Projects, case studies and contact.",
  path: "/",
});

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(personJsonLd()) }}
      />
      <Intro />
      <Hero />
      <Dossier />
      <FeaturedProjects />
      <ExperienceTimeline />
      <Hackathon />
      <TechStack />
      <GitHubOpenSource />
      <Contact />
    </main>
  );
}
