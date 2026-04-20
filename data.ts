export interface Link {
  name: string;
  url: string;
}

export interface Experience {
  company: string;
  role: string;
  dates: string;
  duration: string;
  location: string;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  institution: string;
  degree: string;
  dates: string | null;
}

export interface Project {
  title: string;
  source: string;
  year: string;
  bullets: string[];
}

export interface ResumeData {
  basics: {
    name: string;
    title: string;
    summary: string;
    location: string;
    email: string;
    phone: string | null;
    links: Link[];
  };
  experience: Experience[];
  achievements: { title: string; value: string; description: string }[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  certifications: string[];
  extra: string[];
}
