export type ToolGroup = {
  /** Also the icon's file name: public/icons/<id>.png. */
  id: "languages" | "frameworks" | "data" | "hardware";
  /** Lowercase card title. */
  title: string;
  items: string[];
};

/** Chapter 06's four cards, in order. */
export const toolGroups: ToolGroup[] = [
  {
    id: "languages",
    title: "languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C++", "PHP"],
  },
  {
    id: "frameworks",
    title: "frameworks",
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
    id: "data",
    title: "data",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Supabase"],
  },
  {
    id: "hardware",
    title: "hardware & IoT",
    items: ["ESP32", "Arduino", "GPS", "DHT22", "IoT Systems"],
  },
];

/** Everyday tools: the two marquee rows under the cards, split in half. */
export const tools: string[] = [
  "Git",
  "GitHub",
  "VS Code",
  "Colab",
  "Figma",
  "Claude Code",
  "Codex",
  "Cursor",
];
