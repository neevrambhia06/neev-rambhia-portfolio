export type Education = {
  degree: string;
  institution: string;
  location?: string;
  affiliation?: string;
  period: string;
  current?: boolean;
};

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  aboutHeadline: string;
  bio: string[];
  interests: string[];
  leadershipNote: string;
  links: {
    email: string;
    github: string;
    linkedin: string;
    phone?: string;
  };
  education: Education[];
  certifications: string[];
};

export const profile: Profile = {
  name: "Neev Rambhia",
  role: "AI/ML Engineer • Full-Stack Developer • Product Builder",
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
    phone: "+91 9372266373", 
    github: "https://github.com/neevrambhia06",
    linkedin: "https://www.linkedin.com/in/neevrambhia",
  },
  education: [
    {
      degree: "B.E. Artificial Intelligence & Machine Learning",
      institution: "A.P. Shah Institute of Technology, Thane",
      affiliation: "University of Mumbai",
      period: "Class of 2028",
      current: true,
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Shri Bhagubhai Mafatlal Polytechnic",
      period: "Sep 2022 – Jun 2025",
    },
  ],
  certifications: [
    "Oracle Academy Java Certification",
    "Deloitte Australia Virtual Internship (Forage)",
  ],
};
