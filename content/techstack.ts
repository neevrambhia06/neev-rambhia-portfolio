export type TechCategory = {
  label: string;
  items: string[];
};

/**
 * Categorized technology system following the "NEEV = FOUNDATION" hierarchy.
 */
export const techstack: TechCategory[] = [
  {
    label: "Languages & OOP",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C++", "PHP"],
  },
  {
    label: "Frameworks & Libraries",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "FastAPI",
    ],
  },
  {
    label: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Supabase", "NoSQL"],
  },
  {
    label: "Hardware & IoT",
    items: ["ESP32", "Arduino", "GPS", "DHT22", "IoT Systems"],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Colab",
      "Figma",
      "Claude Code",
      "Codex",
      "Cursor",
    ],
  },
];
