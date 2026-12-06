export type Achievement = {
  title: string;
  category: "hackathon" | "certification" | "leadership";
  issuer?: string;
  date?: string;
  description?: string;
  highlight?: boolean;
};

export const achievements: Achievement[] = [
  {
    title: "Top 10 Finalist",
    category: "hackathon",
    issuer: "Buildathon 2026",
    description:
      "Developed 'CodeAtlas' and secured a Top 10 position in a highly competitive hackathon, validating the ability to architect and build robust AI software reasoning engines rapidly under strict time constraints.",
    highlight: true,
  },
  {
    title: "Oracle Academy Java Certification",
    category: "certification",
    issuer: "Oracle Academy",
  },
  {
    title: "Deloitte Australia Virtual Internship",
    category: "certification",
    issuer: "Forage",
    description:
      "Designed a data visualization dashboard proposal for a simulated client engagement, translating actionable metrics for stakeholder decision-making. Delivered a client-ready technical proposal meeting Deloitte consulting delivery standards.",
  },
];
