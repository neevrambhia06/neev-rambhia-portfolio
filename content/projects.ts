export type CaseStudySection = {
  id: string;
  heading: string;
  /**
   * Paragraphs, then `bullets` as a list. A blank line or a "TODO(content):
   * …" note is a placeholder the case study never shows; a part left with
   * nothing else is skipped, and the rest are numbered among themselves.
   */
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
  /** One line on what it achieved, on its card or /projects row. */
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
  /**
   * Where the project sits wherever projects are listed, 1 first: chapter
   * 03's carousel, /projects, each case study's "next" link. lib/projects
   * sorts by it; nothing relies on this array's order.
   */
  order: number;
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
      alt: "CodeAtlas landing page",
    },
    summary:
      "AI Software Reasoning Engine that reconstructs architecture, capabilities, user journeys, and logic gaps directly from source repositories.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "LLMs"],
    links: {
      github: "https://github.com/neevrambhia06/CodeAtlas",
    },
    featured: true,
    order: 1,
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
    cover: { src: "/projects/voltpark-1.png", alt: "Voltpark landing page" },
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
    order: 2,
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
    slug: "royalty-auditor",
    title: "Royalty Auditor",
    outcome:
      "Audits 100k+ synthetic play logs for underpaid royalties, expired licenses and out-of-territory plays.",
    cover: {
      src: "/projects/royalty-auditor-1.png",
      alt: "Royalty Auditor executive dashboard",
    },
    summary:
      "Finds the royalties streaming platforms owe but don't pay, by checking 100k+ synthetic play logs against tiered licensing contracts.",
    tech: ["FastAPI", "React", "SQLite", "SQLAlchemy", "Recharts"],
    links: {
      github: "https://github.com/neevrambhia06/royalty-auditor",
      live: "https://digital-license-royalty-auditor.vercel.app/",
    },
    featured: true,
    order: 3,
    caseStudy: {
      problem: section("problem", "Problem", [
        "Streaming platforms owe royalties under tiered licensing contracts, and some of that money never gets paid. Finding it means checking every play against its contract: what the tiered rates say it's worth, whether the license was still valid, and whether the contract covers the territory it was played in.",
      ]),
      solution: section("solution", "Solution", [
        "Royalty Auditor checks 100k+ synthetic play logs against tiered licensing contracts and flags underpayments, expired licenses and plays in territories a contract doesn't cover. One API call, POST /api/audit/run, runs an audit.",
      ]),
      architecture: section(
        "architecture",
        "Architecture",
        [
          "Each audit is a pipeline of single-purpose agents, orchestrated by AuditOrchestrator:",
        ],
        [
          "ContractReaderAgent turns contract text into machine-checkable terms.",
          "UsageAgent aggregates raw play logs per asset, in SQL.",
          "RoyaltyAgent applies tiered rates and minimum guarantees.",
          "AuditAgent compares what was owed with what the ledger shows was paid.",
          "ViolationAgent flags expired-license and out-of-territory plays.",
        ]
      ),
      development: section("development", "Development", [
        "A FastAPI backend, with SQLAlchemy over SQLite, runs the agents and serves the results. The frontend is React 18 on Vite, with TanStack Query for data fetching and Recharts for charts. It's deployed on Vercel.",
        "Read endpoints serve stats, contracts, logs, payments, audit results, violations, traces and usage aggregation. The data is synthetic: a generator script writes 100k+ play logs to SQLite.",
      ]),
      challenges: section("challenges", "Challenges", [
        "TODO(content): what was hard to build? Not in the README, and no other doc covers it.",
      ]),
      result: section("result", "Result", [
        "On a synthetic set of 1,000 contracts, it flagged $52,340 in leakage and 142 violations.",
      ]),
    },
  },
  {
    slug: "fixora",
    title: "Fixora",
    outcome:
      "Students and staff report campus issues in one form; maintenance works them from a live queue.",
    cover: { src: "/projects/fixora-1.png", alt: "Fixora admin dashboard" },
    summary:
      "Campus maintenance without the WhatsApp group: report an issue in one form, fix it from a live queue, and see what keeps breaking.",
    tech: ["React", "Spring Boot", "PostgreSQL", "Firebase", "Docker"],
    links: {
      github: "https://github.com/neevrambhia06/Fixora",
      live: "https://fixora-issues-in-solution-out.vercel.app",
    },
    featured: true,
    order: 4,
    caseStudy: {
      problem: section("problem", "Problem", [
        "Campus maintenance needs more than a WhatsApp group. Students and staff need one place to report what's broken, the maintenance team needs a queue to work from, and admins need to see what keeps breaking, and where.",
      ]),
      solution: section("solution", "Solution", [
        "Fixora gives each of them their own part of one app: a short form to report an issue, a live queue to work through, and an admin dashboard with analytics.",
      ]),
      architecture: section("architecture", "Architecture", [
        "The frontend is React 19 on Vite, with a live issue feed from Firebase Firestore. The backend is a Spring Boot 3.2 REST API on Java 21 and Spring Data JPA, using H2 locally and PostgreSQL in production. The API is Dockerized and deployed on Render; the frontend is on Vercel.",
      ]),
      development: section(
        "development",
        "Development",
        [],
        [
          "Report: title, category, location, priority and description in one form.",
          "Track: a status timeline on every issue, from open to in progress to resolved.",
          "Triage: an admin dashboard with filters, priorities and a maintenance-team view.",
          "Understand: analytics across categories and locations, plus campus announcements.",
          "A REST API to list, read, create, update and delete issues, with admin login and a health check.",
        ]
      ),
      challenges: section("challenges", "Challenges", [
        "Four kinds of user, on two kinds of screen: students and technicians on their phones, often on the move or at the repair itself, and faculty and administrators at desks.",
        "Reporting had to stay quick, with a ticket filed in under 30 seconds. Technicians needed quick status taps on a phone; dispatchers needed dense views they could scan.",
        "The accessibility target is WCAG 2.1 AA: 4.5:1 contrast for text, 44 × 44 px touch targets, visible keyboard focus and support for reduced motion.",
      ]),
      result: section("result", "Result", [
        "TODO(content): who uses it, and what changed. Neither the README nor PRODUCT.md has outcomes.",
      ]),
    },
  },
  {
    slug: "codespace",
    title: "CodeSpace",
    outcome:
      "Lighthouse 95 for performance and 100 for accessibility on its dashboard, with role checks in every Server Action.",
    cover: { src: "/projects/codespace-1.png", alt: "CodeSpace landing page" },
    summary:
      "An IDE-style workspace for developers: projects, tasks, code snippets and notes in one place, with role-based access checked on the server.",
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma"],
    links: {
      github: "https://github.com/neevrambhia06/codespace",
      live: "https://codespace-five.vercel.app",
    },
    featured: true,
    order: 5,
    caseStudy: {
      problem: section("problem", "Problem", [
        "TODO(content): the problem it solves. The README, ARCHITECTURE.md and PERFORMANCE.md say what CodeSpace is, not why it was built.",
      ]),
      solution: section("solution", "Solution", [
        "CodeSpace puts a developer's projects, tasks, code snippets and notes in one IDE-style interface, with real role-based access.",
      ]),
      architecture: section("architecture", "Architecture", [
        "Next.js 16 on the App Router with Server Actions, React 19 and TypeScript. PostgreSQL through Prisma for data, Better Auth for sign-in, Tailwind and shadcn/ui for the interface, Zod and React Hook Form for forms, Zustand for client state, and Resend with React Email for email.",
        "Access is checked twice: sessions in src/proxy.ts, then what a role may do inside every Server Action and Route Handler.",
      ]),
      development: section(
        "development",
        "Development",
        [],
        [
          "Projects and tasks, with priority and status filters.",
          "Snippets and notes, as a personal knowledge base.",
          "Three roles: ADMIN, MEMBER and GUEST. New sign-ups start as GUEST.",
          "An audit log of workspace activity, including email delivery events from Resend, received through Svix-verified webhooks.",
          "Dynamic Open Graph images at /api/og.",
          "Light and dark themes.",
        ]
      ),
      challenges: section("challenges", "Challenges", [
        'Keeping JavaScript off the page. Components are Server Components by default, and "use client" goes as far down the tree as it can, onto the interactive leaves. Server content passed into a client wrapper goes in as children, so it stays on the server.',
        "Measuring the right page. An earlier Lighthouse audit had scored /login, not the dashboard: a route conflict let a starter page win /, and the signed-out crawler was sent to the login page. After the route was fixed, the dashboard was audited again, signed in as an admin.",
        "That audit found two colours under WCAG AA: muted text at 4.39:1 and red link text at 3.76:1. Both went one Tailwind step darker, to gray-600 and red-600, which took accessibility from 96 to 100.",
      ]),
      result: section("result", "Result", [
        "Lighthouse on the signed-in dashboard, in a production build: 95 for performance and 100 for accessibility, with a 1.1 s LCP, 0 ms of total blocking time and a CLS of 0.001.",
      ]),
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
      github: "https://github.com/neevrambhia06/payroll-system",
    },
    featured: false,
    order: 6,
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
    featured: false,
    order: 7,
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
