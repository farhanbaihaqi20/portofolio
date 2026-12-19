export type ProjectStatus = 'Live' | 'Active Development' | 'Completed' | 'Archived';
export type EmbedMode = 'iframe' | 'interactive-preview' | 'spec-only';
export type ViewportPreset = 'desktop' | 'tablet' | 'mobile';

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  highlights: string[];
  teamNote?: string;
}

export interface ProjectGalleryItem {
  src: string;
  label: string;
}

export interface ProjectSpecPreview {
  badge: string;
  headline: string;
  metrics: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  date: string; // YYYY-MM-DD
  role: string;
  status: ProjectStatus;
  flagship?: boolean;
  summary: string;
  stack: string[];
  screenshot?: string;
  gallery?: ProjectGalleryItem[];
  specPreview?: ProjectSpecPreview;
  liveUrl?: string;
  repoUrl: string;
  embedMode: EmbedMode;
  embedUrl?: string;
  embedNote?: string;
  defaultViewport?: ViewportPreset;
  caseStudy: ProjectCaseStudy;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string; // YYYY-MM-DD
  validUntil?: string; // YYYY-MM-DD
  category: string;
  credentialId?: string;
  verifyUrl?: string;
  file: string;
  thumbnail?: string;
  note?: string;
  summary: string;
  skills?: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  sortDate: string; // YYYY-MM-DD
  ongoing?: boolean;
  category: string;
  role: string;
  organization: string;
  summary: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  primary?: boolean;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export type CvLang = 'en' | 'id';

export interface CvFiles {
  en: string;
  id: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  handle: string;
  headlinePrimary: string;
  headlineAccent: string;
  subheadline: string;
  location: string;
  timezone: string;
  university: string;
  semester: string;
  degreeFocus: string;
  availability: string;
  email: string;
  photo: string;
  cvUrl?: string;
  cvFiles?: CvFiles;
  nowSummary: string;
  bio: string[];
  honors: string[];
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    instagramHandle: string;
    orcid?: string;
    orcidId?: string;
  };
  skills: SkillGroup[];
}
