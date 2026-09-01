import { profile } from './profile';

export type TechCategory = {
  label: string;
  items: string[];
};

/**
 * Categorized technology system following the "NEEV = FOUNDATION" hierarchy.
 */
export const techstack: TechCategory[] = [
  { label: 'Intelligence (AI & ML)', items: ['Python', 'Machine Learning', 'Computer Vision', 'Data Processing', 'AI Systems'] },
  { label: 'Systems (Frontend & Backend)', items: ['Next.js', 'React', 'Node.js', 'Express', 'Tailwind CSS', 'REST APIs', 'FastAPI'] },
  { label: 'Infrastructure (Databases & Cloud)', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Firebase', 'NoSQL'] },
  { label: 'Foundation (Programming & Tools)', items: ['JavaScript', 'TypeScript', 'Java', 'C++', 'Git', 'GitHub', 'Figma', 'Claude Code', 'Cursor'] },
  { label: 'Hardware (IoT)', items: ['ESP32', 'Arduino', 'IoT Systems'] }
];
