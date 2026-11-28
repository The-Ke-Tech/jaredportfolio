export interface Project {
  slug: string;
  title: string;
  description: string;
  details: string;
  image: string;
  tags: string[];
  github?: string;
  live?: string;
}

export type SkillCategory =
  | "Programming Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Hardware & Repair" | "Technical Support" | "Networking"
  | "Cybersecurity"
  | "Cloud & DevOps"
  | "Operating Systems"
  | "Tools & Workflow"
  | "Soft Skills";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  details: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  details?: string;
}

export interface Social {
  label: string;
  href: string;
}