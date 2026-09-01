export type Experience = {
  role: string;
  organization: string;
  period: string;
  summary?: string;
  highlights?: string[];
};

export const experience: Experience[] = [
  {
    role: "Technical Training Program Intern",
    organization: "Senkusha",
    period: "2024",
    summary:
      "Engineered extraction and integration logic for an expense-tracking pipeline processing Gmail receipts.",
    highlights: [
      "Engineered extraction/integration logic for Swiggy Instamart within a team-built expense-tracking pipeline, parsing 7-8 structured fields from Gmail receipts with 100% accuracy",
      "Collaborated to extend the pipeline across Swiggy Food, Zomato, and Instamart covering 3 months of receipt data",
      "Co-built Power BI dashboard visualizations segmenting spend by platform and category",
    ],
  },
  {
    role: "Technology Virtual Intern",
    organization: "Deloitte Australia (Forage)",
    period: "2023",
    summary: "Completed a simulated virtual experience focusing on cloud engineering and technology consulting.",
    highlights: [
      "Participated in simulated technology consulting projects, focusing on cloud infrastructure analysis.",
      "Gained practical exposure to technology strategy and large-scale architectural planning.",
    ],
  }
];
