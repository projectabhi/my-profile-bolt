export type SkillCategory =
  | "Backend"
  | "Cloud"
  | "Data"
  | "Frontend";

export interface Skill {
  name: string;
  /** Proficiency 1–5 (drives the bar width as level * 20%). */
  level: number;
  category: SkillCategory;
  /** Tailwind gradient classes for the progress bar fill. */
  gradient: string;
}

export const categoryMeta: Record<
  SkillCategory,
  { label: string; dot: string; text: string }
> = {
  Backend: { label: "Backend & Languages", dot: "bg-blue-500", text: "text-blue-600" },
  Cloud: { label: "Cloud (AWS)", dot: "bg-orange-500", text: "text-orange-600" },
  Data: { label: "Data & Messaging", dot: "bg-emerald-500", text: "text-emerald-600" },
  Frontend: { label: "Frontend", dot: "bg-violet-500", text: "text-violet-600" },
};

export const skillsExpertise: Skill[] = [
  { name: "Java", level: 4, category: "Backend", gradient: "from-blue-500 to-blue-600" },
  { name: "JUnit", level: 4, category: "Backend", gradient: "from-blue-500 to-blue-600" },
  { name: "Spring Boot", level: 4, category: "Backend", gradient: "from-blue-500 to-indigo-600" },
  { name: "WebFlux", level: 3, category: "Backend", gradient: "from-blue-500 to-indigo-600" },
  { name: "GraphQL", level: 4, category: "Backend", gradient: "from-pink-500 to-rose-500" },
  { name: "AWS EC2", level: 3, category: "Cloud", gradient: "from-orange-400 to-orange-600" },
  { name: "AWS ECS", level: 3, category: "Cloud", gradient: "from-orange-400 to-orange-600" },
  { name: "AWS Glue", level: 3, category: "Cloud", gradient: "from-orange-400 to-amber-600" },
  { name: "AWS CloudWatch", level: 4, category: "Cloud", gradient: "from-orange-400 to-amber-600" },
  { name: "AWS Lambda", level: 3, category: "Cloud", gradient: "from-orange-400 to-amber-600" },
  { name: "AWS Aurora", level: 3, category: "Cloud", gradient: "from-orange-400 to-amber-600" },
  { name: "Kafka", level: 3, category: "Data", gradient: "from-emerald-400 to-teal-600" },
  { name: "Oracle", level: 4, category: "Data", gradient: "from-emerald-400 to-teal-600" },
  { name: "React", level: 3, category: "Frontend", gradient: "from-violet-500 to-cyan-500" },
];