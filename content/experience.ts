export type Experience = {
  role: string;
  organization: string;
  summary: string;
};

export const experience: Experience[] = [
  {
    role: "Product Developer",
    organization: "Voltpark",
    summary:
      "Owned product experience and UI for an EV charging booking platform built on React, Supabase, Tailwind CSS, and Razorpay.",
  },
  {
    role: "Technical Training Program Intern",
    organization: "Senkusha",
    summary:
      "Engineered extraction and integration logic for an expense-tracking pipeline processing Gmail receipts.",
  },
  {
    role: "Virtual Internship Participant",
    organization: "Deloitte Australia (via Forage)",
    summary:
      "Designed a data visualization dashboard proposal for a simulated client engagement.",
  },
];
