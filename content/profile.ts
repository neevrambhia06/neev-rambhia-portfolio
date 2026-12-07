export type Education = {
  degree: string;
  institution: string;
  location?: string;
  affiliation?: string;
  period: string;
  current?: boolean;
  /** Compact forms for tight spots, such as the dossier card. */
  short: { degree: string; institution: string; period: string };
};

export type Stat = {
  /**
   * The figure, set large: "Top 10", "15–20". A plain number ("1,000")
   * counts up in chapter 04.
   */
  value: string;
  /** A unit after the figure, set small in chapter 04: "s". */
  unit?: string;
  /** What it counts, under the figure in chapter 04. */
  label: string;
  /** Shorter label for the hero widget. Only the stats it shows have one. */
  heroLabel?: string;
  /**
   * Slug of the project the figure belongs to. Its card in chapter 03 wears
   * it as a Flame Orange tag: "top 10 · buildathon 2026".
   */
  project?: string;
};

export type Profile = {
  name: string;
  role: string;
  /** The hero's h1. `accent` is its last word or phrase, set in Flame Orange. */
  headline: { text: string; accent: string };
  /**
   * Site-relative path to the hero portrait in public/. Until the file
   * exists the hero shows a placeholder panel.
   */
  portrait: { src: string; alt: string };
  /** Slug (content/projects.ts) of the project in the hero's "now building" widget. */
  nowBuilding: string;
  /** Chapter 04's figures; those with a heroLabel also sit in the hero. */
  stats: Stat[];
  /** The dossier card's "focus" row, joined with " · ". */
  focus: string[];
  /** The dossier card's "status" row. `open` lights the Flame Orange dot. */
  availability: { open: boolean; label: string };
  tagline: string;
  aboutHeadline: string;
  bio: string[];
  interests: string[];
  leadershipNote: string;
  links: {
    email: string;
    github: string;
    linkedin: string;
    /** Site-relative path to the résumé PDF in public/. */
    resume: string;
  };
  /** Where Neev is, for the footer's local time. */
  location: {
    city: string;
    /** ISO 3166 country code. */
    country: string;
    /** IANA time zone. */
    timeZone: string;
    /** Short zone name shown after the time. */
    zoneLabel: string;
  };
  education: Education[];
  certifications: string[];
};

export const profile: Profile = {
  name: "Neev Rambhia",
  role: "AI/ML engineer building full-stack AI products",
  headline: { text: "clarity first. then the system.", accent: "system." },
  portrait: {
    src: "/portrait.jpg",
    alt: "Neev Rambhia, lit from behind in orange, looking at the camera",
  },
  nowBuilding: "codeatlas",
  stats: [
    {
      value: "Top 10",
      label: "Buildathon 2026, with CodeAtlas",
      heroLabel: "Buildathon 2026",
      project: "codeatlas",
    },
    {
      value: "15–20",
      unit: "s",
      label: "Voltpark booking confirmation",
      heroLabel: "Voltpark bookings",
    },
    { value: "1,000", label: "payroll records automated" },
    { value: "100", label: "concurrent users across 5 role tiers" },
  ],
  focus: ["AI systems", "full-stack products"],
  availability: { open: true, label: "available for new roles" },
  tagline:
    "Engineering intelligent systems and robust software products from first principles.",
  aboutHeadline:
    "I believe good products start with strong foundations — understanding the problem, architecting the system, and building technology that scales.",
  bio: [
    "I bridge the gap between artificial intelligence and product engineering. Currently studying AI/ML at A.P. Shah Institute of Technology (following a foundation in Computer Engineering from SBMP), I focus on writing clean, scalable, and maintainable code.",
    "My work spans training machine learning models, designing backend architectures, and crafting intuitive user interfaces. I don't just write code; I build systems that solve real problems.",
  ],
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full-Stack Development",
    "Product Engineering",
    "Automation",
    "Modern Web Technologies",
  ],
  leadershipNote:
    "As Technical Head for a multi-day Jain Temple Exhibition, I led technical operations, media coverage, and team coordination. This experience reinforced my belief that successful execution requires clear communication, problem-solving under constraints, and a strong foundational plan.",
  links: {
    email: "neevrambhia06@gmail.com",
    github: "https://github.com/neevrambhia06",
    linkedin: "https://www.linkedin.com/in/neevrambhia",
    resume: "/resume.pdf",
  },
  location: {
    city: "Thane",
    country: "IN",
    timeZone: "Asia/Kolkata",
    zoneLabel: "IST",
  },
  education: [
    {
      degree: "B.E. Artificial Intelligence & Machine Learning",
      institution: "A.P. Shah Institute of Technology, Thane",
      affiliation: "University of Mumbai",
      period: "Class of 2028",
      current: true,
      short: {
        degree: "B.E. AI & ML",
        institution: "A.P. Shah Institute of Technology",
        period: "class of 2028",
      },
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Shri Bhagubhai Mafatlal Polytechnic",
      period: "Sep 2022 – Jun 2025",
      short: {
        degree: "Diploma in Computer Engineering",
        institution: "SBMP",
        period: "2022–2025",
      },
    },
  ],
  certifications: [
    "Oracle Academy Java Certification",
    "Deloitte Australia Virtual Internship (Forage)",
  ],
};
