import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import dynamic from "next/dynamic";
import type { Metadata } from "next";

const FeaturedProjects = dynamic(() => import("@/components/sections/FeaturedProjects").then(mod => mod.FeaturedProjects));
const ExperienceTimeline = dynamic(() => import("@/components/sections/ExperienceTimeline").then(mod => mod.ExperienceTimeline));
const Hackathon = dynamic(() => import("@/components/sections/Hackathon").then(mod => mod.Hackathon));
const TechStack = dynamic(() => import("@/components/sections/TechStack").then(mod => mod.TechStack));
const GitHubOpenSource = dynamic(() => import("@/components/sections/GitHubOpenSource").then(mod => mod.GitHubOpenSource));
const Contact = dynamic(() => import("@/components/sections/Contact").then(mod => mod.Contact));

export const metadata: Metadata = {
  title: "NEEV — Building from strong foundations",
  description: "AI/ML Engineer, Full-Stack Developer, and Product Builder.",
};

export default function HomePage() {
  // Structured Data (Person Schema)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Neev Rambhia",
    "jobTitle": "AI/ML Engineer & Full-Stack Developer",
    "url": "https://neevrambhia.com",
    "sameAs": [
      "https://github.com/neevrambhia06",
      "https://linkedin.com/in/neev-rambhia" // Fallback if exact profile ID differs
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
