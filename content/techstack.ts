export type ToolGroup = {
  /** Also the icon's file name: public/icons/<id>.png. */
  id: "ai-ml" | "languages" | "frameworks" | "data" | "cloud" | "hardware";
  /** Lowercase card title. */
  title: string;
  /** The headline skills only, four or five. */
  items: string[];
};

/** Chapter 06's six cards, in order. */
export const toolGroups: ToolGroup[] = [
  {
    id: "ai-ml",
    title: "ai / ml",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "LLMs & RAG", "OpenCV"],
  },
  {
    id: "languages",
    title: "languages",
    items: ["Python", "Java", "C", "C++", "TypeScript"],
  },
  {
    id: "frameworks",
    title: "frameworks",
    items: ["React", "Next.js", "Node.js", "FastAPI", "Tailwind CSS"],
  },
  {
    id: "data",
    title: "data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    id: "cloud",
    title: "cloud & devops",
    items: ["Docker", "AWS", "Vercel", "GitHub Actions", "Linux"],
  },
  {
    id: "hardware",
    title: "hardware & IoT",
    items: ["ESP32", "Arduino", "Raspberry Pi", "IoT systems"],
  },
];

/** Everyday tools: the two marquee rows under the cards, top then bottom. */
export const toolRows: [string[], string[]] = [
  ["Git", "GitHub", "VS Code", "Jupyter", "Colab", "Postman"],
  ["Figma", "Claude Code", "Codex", "Cursor", "Notion", "Hugging Face"],
];
