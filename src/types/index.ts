export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  thumbnail: string;
  category: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  highlights?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: {
    name: string;
    icon?: string;
    tag?: string;
  }[];
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  domain: string;
  location?: string;
  workMode: 'Remote' | 'Online' | 'On-site' | 'Hybrid';
  duration: string;
  technologies: string[];
  projects: string[];
  learningOutcomes: string;
  certificateUrl?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  startDate?: string;
  domain: string;
  certificateId?: string;
  description?: string;
  certificatePdfUrl?: string;
  credentialUrl?: string;
  image?: string;
  skillsCovered?: string[];
}

export interface PersonalInfo {
  name: string;
  title: string;
  subTitle: string;
  bioParagraphs: string[];
  email: string;
  github: string;
  linkedin: string;
  location: string;
  statusText: string;
  resumePdfUrl: string;
}
