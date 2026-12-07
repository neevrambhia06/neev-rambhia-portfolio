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
  /** One line on what it achieved, for its card in chapter 03. */
  outcome: string;
  /**
   * The card's screenshot, in public/: "/projects/<slug>-1.png". Until the
   * file exists the card shows a placeholder panel with the project's name.
   */
  cover: { src: string; alt: string };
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
    outcome:
      "Maps a codebase's architecture, user journeys and logic gaps, with evidence for every claim.",
    cover: {
      src: "/projects/codeatlas-1.png",
      alt: "CodeAtlas analysis dashboard",
    },
    summary:
      "AI Software Reasoning Engine that reconstructs architecture, capabilities, user journeys, and logic gaps directly from source repositories.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "LLMs"],
    links: {
      github: "https://github.com/neevrambhia06/CodeAtlas",
    },
    featured: true,
    caseStudy: {
      problem: section("problem", "Problem", [
        "Developers onboarding onto unfamiliar codebases spend days reading thousands of lines of code to understand what a system actually does. There was no tool that could transform an existing repository into business-level insight — capabilities, user journeys, and logic gaps — with evidence to back every claim.",
      ]),
      solution: section("solution", "Solution", [
        "CodeAtlas is an AI-powered Software Reasoning Engine designed to help developers understand unfamiliar codebases without manually reading thousands of lines of code. It parses repositories, builds a software knowledge graph, infers the application's business domain, reconstructs user journeys, detects implemented capabilities, and identifies potential logic gaps with explainable, evidence-backed reasoning.",
        "Unlike AI coding assistants that generate code, CodeAtlas focuses on understanding existing software systems by transforming source code into actionable architectural and business insights.",
      ]),
      architecture: section("architecture", "Architecture", [
        "I designed the complete Software Reasoning architecture: an AST-based repository parsing pipeline feeds a software knowledge graph (Neo4j), which powers a Domain Inference Engine, Capability Intelligence modules with confidence scoring, Journey Reconstruction workflows, and Logic Gap Detection. A FastAPI backend serves the analysis to a Next.js dashboard, with PostgreSQL handling application data and JWT-based authentication.",
      ]),
      development: section(
        "development",
        "Development",
        [
          "The system employs a phased inference model. It begins with a domain inference phase to establish the context of the repository. Rather than hallucinating capabilities, it utilizes a strict confidence/evidence model—every architectural claim it makes is backed by specific code evidence.",
        ],
        [
          "Repository upload via ZIP or Git URL with AST-based parsing.",
          "Interactive Software Knowledge Graph visualized with React Flow.",
          "Domain Inference Engine that identifies the application's business domain.",
          "Capability Intelligence with confidence scoring for detected features.",
          "User Journey Reconstruction from code-level evidence.",
          "Logic Gap Detection surfacing missing or incomplete flows.",
          "Evidence-backed AI explanations for every insight.",
          "Interactive analysis dashboard with report generation.",
        ]
      ),
      challenges: section("challenges", "Challenges", [
        "Preventing the LLM from hallucinating architectures that sounded plausible but didn't exist in the actual code.",
        "Parsing massive repositories without exceeding context windows or API rate limits.",
      ]),
      result: section("result", "Result", [
        "Transforms raw source code into business insight: repositories are parsed into a knowledge graph, then reasoned over to produce domains, capabilities, journeys, and logic gaps — each backed by explainable evidence and confidence scores.",
      ]),
      gallery: [
        {
          alt: "TODO(content): Add CodeAtlas knowledge graph visualization screenshot",
        },
        { alt: "TODO(content): Add CodeAtlas analysis dashboard screenshot" },
      ],
    },
  },
  {
    slug: "voltpark",
    title: "Voltpark",
    outcome:
      "Cut EV charging booking confirmation to 15–20 seconds with Razorpay and barcodes.",
    cover: { src: "/projects/voltpark-1.png", alt: "Voltpark dashboard" },
    summary:
      "A smart parking and EV charging platform unifying discovery, booking, and property management across multiple user roles.",
    tech: [
      "Next.js",
      "React",
      "Firebase",
      "Tailwind CSS",
      "Google Maps",
      "Razorpay",
    ],
    links: {
      github: "https://github.com/neevrambhia06/Voltpark",
      live: "https://voltpark-kappa.vercel.app/",
    },
    featured: true,
    caseStudy: {
      problem: section("problem", "Problem", [
        "EV drivers needed a fast, reliable way to discover and book charging slots without manual filtering, while station owners needed a secure system to manage tiers of access and payments.",
      ]),
      solution: section("solution", "Solution", [
        "Voltpark is a smart parking and EV charging platform designed to simplify the booking and management experience. I worked as a Product Developer, taking ownership of the product's UI and architecting core full-stack workflows from the ground up.",
      ]),
      architecture: section("architecture", "Architecture", [
        "I architected the database schema and system design using Supabase to support 100 concurrent users across 5 role-based access tiers and 7 relational tables. The architecture securely separates the owner dashboard from the admin dashboard and user booking flows.",
      ]),
      development: section(
        "development",
        "Development",
        ["The platform covers the entire lifecycle of EV charging:"],
        [
          "Location-based slot discovery via geolocation search, reducing manual filter steps to a single query.",
          "Authentication and authorization using Supabase Row-Level Security across 5 user roles, preventing cross-role data access.",
          "Integrated Razorpay payments and barcode confirmation.",
          "Distinct dashboards for end-users, station owners, and global admins.",
          "Responsive, mobile-first booking flow.",
        ]
      ),
      challenges: section("challenges", "Challenges", [
        "Future iterations will include deeper map integrations and expanded payment gateway options.",
      ]),
      result: section("result", "Result", [
        "15–20 second bookings: By replacing manual verification with Razorpay payments and barcode confirmation, we cut the booking confirmation time drastically (validated across 15 simulated transactions).",
      ]),
      gallery: [
        { alt: "TODO(content): Add Voltpark dashboard screenshot" },
        { alt: "TODO(content): Add Voltpark booking flow screenshot" },
      ],
    },
  },
  {
    slug: "employee-payroll-system",
    title: "Employee Payroll Management System",
    outcome:
      "Automated payroll for 1,000 employee records, from 10–15 manual steps to 3–4.",
    cover: {
      src: "/projects/employee-payroll-system-1.png",
      alt: "Payroll system dashboard",
    },
    summary:
      "Automated payroll calculation for 1,000 employee records, replacing manual computation with a single MVC-driven workflow.",
    tech: ["Java", "Servlets", "JSP", "JDBC", "SQLite", "HTML/CSS"],
    links: {
      github: "https://github.com/neevrambhia06/Employee-Payroll-System",
    },
    featured: true,
    caseStudy: {
      problem: section("problem", "Problem Statement", [
        "Manual payroll processing for large workforces required 10–15 steps per employee. The process was heavily error-prone, time-consuming, and failed to scale for a 1,000+ employee headcount.",
      ]),
      solution: section("solution", "Overview", [
        "An enterprise-grade payroll management system built in Java. The system automates the calculation of base pay, deductions, and tax, providing a streamlined workflow for HR administrators.",
      ]),
      architecture: section("architecture", "Architecture", [
        "The system is built on a robust MVC (Model-View-Controller) architecture. Java Servlets handle the core business logic, a JSP-based dynamic UI serves the presentation layer, and JDBC connects to an SQLite database for persistent storage.",
      ]),
      development: section("development", "Key Features", [
        "CRUD-based employee management module.",
        "Automated payroll calculation handling base pay, deductions, and tax brackets.",
        "Dedicated report generation module.",
        "JSP-based dynamic UI that simplifies the user experience.",
      ]),
      challenges: section("challenges", "Challenges", [
        "Scaling calculations accurately across a large dataset while keeping the UI responsive.",
      ]),
      result: section("result", "Result", [
        "1,000 employee records automated successfully.",
        "Streamlined payroll processing from 10–15 manual steps down to just 3–4 system-driven steps via the new dynamic UI.",
      ]),
      gallery: [{ alt: "Payroll system dashboard screenshot" }],
    },
  },
  {
    slug: "flex-gym-management",
    title: "Flex Gym Management System",
    outcome: "Memberships and payments across 4 tiers for 500 active members.",
    cover: {
      src: "/projects/flex-gym-management-1.png",
      alt: "Flex Gym membership dashboard",
    },
    summary:
      "Membership and payment management system supporting 4 membership tiers, tracking 500 active member records via MySQL.",
    tech: ["HTML", "CSS", "PHP", "MySQL"],
    links: {
      github: "https://github.com/neevrambhia06/Flex-Gym-Management-System",
    },
    featured: false,
    caseStudy: {
      problem: section("problem", "Problem Statement", [
        "Manual membership tracking and physical class scheduling led to frequent double-booking conflicts, lost records, and unreliable revenue reporting.",
      ]),
      solution: section("solution", "Overview", [
        "A complete membership and payment management system designed for gym administrators to track active members, class schedules, and revenue in real time.",
      ]),
      architecture: section("architecture", "Architecture", [
        "A classic LAMP-stack approach: a PHP backend serving an HTML/CSS frontend, with MySQL handling all relational data including members, payments, schedules, and reports.",
      ]),
      development: section("development", "Key Features", [
        "Database-driven class scheduling system.",
        "Admin dashboard surfacing real-time reports on revenue, active members, and expiring memberships.",
        "Support for 4 distinct membership tiers with integrated payment tracking.",
      ]),
      challenges: section("challenges", "Challenges", [
        "Migrating historical paper-based member records into a normalized relational database.",
      ]),
      result: section("result", "Result", [
        "Zero double-bookings: Replaced manual class scheduling with a database-driven system, completely eliminating conflicts.",
        "Successfully tracked 500 active member records via the MySQL database.",
      ]),
      gallery: [{ alt: "Gym management dashboard screenshot" }],
    },
  },
];
