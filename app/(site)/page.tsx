import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { jsonLdScript, pageMetadata, personJsonLd } from "@/lib/metadata";

const FeaturedProjects = dynamic(() => import("@/components/sections/FeaturedProjects").then(mod => mod.FeaturedProjects));
const ExperienceTimeline = dynamic(() => import("@/components/sections/ExperienceTimeline").then(mod => mod.ExperienceTimeline));
const Hackathon = dynamic(() => import("@/components/sections/Hackathon").then(mod => mod.Hackathon));
const TechStack = dynamic(() => import("@/components/sections/TechStack").then(mod => mod.TechStack));
const GitHubOpenSource = dynamic(() => import("@/components/sections/GitHubOpenSource").then(mod => mod.GitHubOpenSource));
const Contact = dynamic(() => import("@/components/sections/Contact").then(mod => mod.Contact));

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
      <Hero />
      <About />
      <FeaturedProjects />
      <ExperienceTimeline />
      <Hackathon />
      <TechStack />
      <GitHubOpenSource />
      <Contact />
    </main>
  );
}
