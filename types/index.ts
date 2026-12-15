// types/index.ts
export interface Project {
  title: string;
  description: string;
  technologies: string[];
  date?: string;
  event?: string;
  link?: string;
  github?: string;
  caseStudy?: string;
  wide?: boolean;
}

export interface ExperienceType {
  title: string;
  company: string;
  kind?: string;
  location: string;
  date: string;
  description: string[];
  website?: string;
}
