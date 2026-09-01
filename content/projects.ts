export type CaseStudySection = {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
};

export type CaseStudy = {
  problem: CaseStudySection;
  solution: CaseStudySection;
  architecture: CaseStudySection;
  development: CaseStudySection;
  challenges: CaseStudySection;
  result: CaseStudySection;
  gallery?: { alt: string; url?: string }[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tech: string[];
  links?: {
    github?: string;
    live?: string;
  };
  featured: boolean;
  caseStudy: CaseStudy;
};

// Helper for generating standard text sections
function section(
  id: string,
  heading: string,
  body: string[],
  bullets?: string[]
): CaseStudySection {
  return { id, heading, body, bullets };
}

export const projects: Project[] = [
  {
    slug: "codeatlas",
    title: "CodeAtlas",
    summary:
      "AI Software Reasoning Engine that reconstructs architecture, capabilities, user journeys, and logic gaps directly from source repositories.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "LLMs"],
    links: {
      github: "https://github.com/neevrambhia06/CodeAtlas",
      live: "TODO(content): Add live link if available",
    },
    featured: true,
    caseStudy: {
      problem: section("problem", "Problem", [
        "Modern codebases often outgrow their documentation. Engineers onboarding to a new project spend weeks reverse-engineering architecture, state management, and critical logic paths. CodeAtlas was built to automate this cognitive heavy lifting."
      ]),
      solution: section("solution", "Solution", [
        "CodeAtlas acts as an intelligent reasoning engine for large-scale codebases. Instead of just wrapping an LLM over a file tree, it actively reconstructs the underlying architecture, maps user journeys, and identifies logical gaps in source code."
      ]),
      architecture: section("architecture", "Architecture", [
        "The system employs a phased inference model. It begins with a domain inference phase to establish the context of the repository. Rather than hallucinating capabilities, it utilizes a strict confidence/evidence model—every architectural claim it makes is backed by specific code evidence.",
        "For state and relationship persistence, I made the decision to back the engine with Supabase, allowing for fast, relational queries over the extracted metadata."
      ]),
      development: section("development", "Development", [
        "Next.js and TypeScript form the core application layer. Development centered around constraining the AI. Early prototypes suffered from hallucinated architecture diagrams. The solution was the confidence/evidence model, forcing the LLM to cite specific line numbers and files before establishing a capability node."
      ]),
      challenges: section("challenges", "Challenges", [
        "Preventing the LLM from hallucinating architectures that sounded plausible but didn't exist in the actual code.",
        "Parsing massive repositories without exceeding context windows or API rate limits."
      ]),
      result: section("result", "Result", [
        "TODO(content): Add specific outcomes, metrics, or hackathon placement context for CodeAtlas."
      ]),
      gallery: [
        { alt: "TODO(content): Add CodeAtlas knowledge graph visualization screenshot" },
        { alt: "TODO(content): Add CodeAtlas analysis dashboard screenshot" },
      ],
    },
  },
  {
    slug: "voltpark",
    title: "Voltpark",
    summary:
      "A smart parking and EV charging platform unifying discovery, booking, and property management across multiple user roles.",
    tech: ["Next.js", "React", "Firebase", "Tailwind CSS", "Google Maps", "Razorpay"],
    links: {
      github: "https://github.com/neevrambhia06/Voltpark",
      live: "https://voltpark-kappa.vercel.app/",
    },
    featured: true,
    caseStudy: {
      problem: section("problem", "Problem", [
        "TODO(content): Add verified problem details."
      ]),
      solution: section("solution", "Solution", [
        "TODO(content): Add verified solution details."
      ]),
      architecture: section("architecture", "Architecture", [
        "TODO(content): Add verified architecture details."
      ]),
      development: section("development", "Development", [
        "TODO(content): Add verified development details."
      ]),
      challenges: section("challenges", "Challenges", [
        "TODO(content): Add verified challenges details."
      ]),
      result: section("result", "Result", [
        "TODO(content): Add verified results details."
      ]),
      gallery: [
        { alt: "TODO(content): Add Voltpark dashboard screenshot" },
        { alt: "TODO(content): Add Voltpark booking flow screenshot" },
      ],
    },
  }
];
